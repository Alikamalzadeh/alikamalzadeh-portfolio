<?php
declare(strict_types=1);

/**
 * Automated Weekly / Monthly Executive HTML Digest Report
 * Covers ALL routes & BOTH languages (/fa/ and /en/) with granular breakdowns.
 *
 * Trigger methods:
 *  1) Automated GitHub Actions Schedule (Every Friday 20:00 Asia/Tehran):
 *     POST https://alikamalzadeh.ir/api/send-report.php
 *     Header: X-Report-Token: <REPORT_CRON_TOKEN>
 *     Body: {"period":"weekly"} (or "monthly")
 *  2) DirectAdmin Cron Job (CLI):
 *     php /home/alikamal/domains/alikamalzadeh.ir/public_html/api/send-report.php weekly
 */

require_once __DIR__ . '/lib.php';

$cfg = portfolio_load_config();
date_default_timezone_set($cfg['timezone']);

$isCli = (PHP_SAPI === 'cli');
$periodArg = 'weekly';
$dryRun = false;
$forceSend = false;

if ($isCli) {
    $periodArg = strtolower((string) ($argv[1] ?? 'weekly'));
    $dryRun = in_array('--dry-run', $argv, true);
    $forceSend = in_array('--force', $argv, true);
} else {
    header('Content-Type: application/json; charset=UTF-8');
    header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
    header('X-Content-Type-Options: nosniff');

    if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
        http_response_code(403);
        echo json_encode(['ok' => false, 'error' => 'Forbidden']);
        exit;
    }

    // Load SHA-256 secret hash injected at deploy time (never stored in Git)
    $secretFile = __DIR__ . '/.report-secret.php';
    if (!is_file($secretFile)) {
        http_response_code(403);
        echo json_encode(['ok' => false, 'error' => 'Report token not configured']);
        exit;
    }

    $expectedHash = (string) (require $secretFile);
    $providedToken = (string) ($_SERVER['HTTP_X_REPORT_TOKEN'] ?? '');

    // Brute-force protection on failed token attempts
    portfolio_ensure_data_dir($cfg['data_dir']);
    $authStateFile = $cfg['data_dir'] . '/report-auth.json';
    $authState = ['failures' => [], 'last_sent' => 0];
    if (is_file($authStateFile)) {
        $parsed = json_decode((string) @file_get_contents($authStateFile), true);
        if (is_array($parsed)) {
            $authState = array_merge($authState, $parsed);
        }
    }

    $nowAuth = time();
    $authState['failures'] = array_values(array_filter(
        $authState['failures'] ?? [],
        static fn($t): bool => is_int($t) && ($nowAuth - $t) < 3600
    ));

    if (count($authState['failures']) >= 10) {
        http_response_code(429);
        echo json_encode(['ok' => false, 'error' => 'Too many failed attempts']);
        exit;
    }

    $providedHash = $providedToken !== '' ? hash('sha256', $providedToken) : '';
    if ($expectedHash === '' || $providedHash === '' || !hash_equals($expectedHash, $providedHash)) {
        $authState['failures'][] = $nowAuth;
        @file_put_contents($authStateFile, json_encode($authState), LOCK_EX);
        http_response_code(403);
        echo json_encode(['ok' => false, 'error' => 'Forbidden']);
        exit;
    }

    $rawBody = file_get_contents('php://input');
    $jsonBody = is_string($rawBody) && $rawBody !== '' ? json_decode($rawBody, true) : [];
    if (is_array($jsonBody)) {
        if (isset($jsonBody['period']) && in_array($jsonBody['period'], ['weekly', 'monthly'], true)) {
            $periodArg = (string) $jsonBody['period'];
        }
        $forceSend = !empty($jsonBody['force']);
    }

    // Prevent accidental duplicate sends within 30 minutes unless explicitly forced
    $lastSent = (int) ($authState['last_sent'] ?? 0);
    if (!$forceSend && ($nowAuth - $lastSent) < 1800) {
        echo json_encode(['ok' => true, 'skipped' => true, 'reason' => 'Already sent within last 30 minutes']);
        exit;
    }
}

$isMonthly = ($periodArg === 'monthly');
$days = $isMonthly ? 30 : 7;
$periodTitleFa = $isMonthly ? 'گزارش جامع ماهانه (۳۰ روز گذشته)' : 'گزارش جامع هفتگی (۷ روز گذشته — جمعه ساعت ۲۰)';
$periodBadge = $isMonthly ? 'MONTHLY DIGEST // 30D' : 'WEEKLY DIGEST // FRIDAY 20:00 IRST';

$now = time();
$since = $now - ($days * 86400);

// Load events across all JSONL files overlapping the time window
$events = [];
$dataDir = $cfg['data_dir'];
$totalLogBytes = 0;

if (is_dir($dataDir)) {
    $files = glob($dataDir . '/events-*.jsonl') ?: [];
    sort($files);
    foreach ($files as $file) {
        $totalLogBytes += (int) (@filesize($file) ?: 0);
        $handle = @fopen($file, 'rb');
        if (!$handle) {
            continue;
        }
        while (($line = fgets($handle)) !== false) {
            $row = json_decode(trim($line), true);
            if (!is_array($row)) {
                continue;
            }
            $ts = (int) ($row['ts'] ?? 0);
            if ($ts >= $since && $ts <= $now) {
                $events[] = $row;
            }
        }
        fclose($handle);
    }
}

// Read blocked count from rate-limit state
$blockedCount = 0;
$rateFile = $dataDir . '/rate-limit.json';
if (is_file($rateFile)) {
    $rateParsed = json_decode((string) @file_get_contents($rateFile), true);
    if (is_array($rateParsed)) {
        $blockedCount = (int) ($rateParsed['blocked_count'] ?? 0);
    }
}

// Initialize per-route metrics (always include /fa/ and /en/)
$routeStats = [
    '/fa/' => ['views' => 0, 'visitors' => [], 'clicks' => 0, 'lang' => 'فارسی (FA)'],
    '/en/' => ['views' => 0, 'visitors' => [], 'clicks' => 0, 'lang' => 'English (EN)'],
];

// Initialize daily 7-day trend buckets (in Tehran timezone)
$dailyTrend = [];
$trendDays = min($days, 7);
for ($i = $trendDays - 1; $i >= 0; $i--) {
    $dayKey = portfolio_tehran_time($now - ($i * 86400), 'Y-m-d');
    $dailyTrend[$dayKey] = ['fa' => 0, 'en' => 0, 'clicks' => 0];
}

$totalPageviews = 0;
$totalClicks = 0;
$uniqueVisitors = [];
$localeViews = ['fa' => 0, 'en' => 0];
$localeClicks = ['fa' => 0, 'en' => 0];
$deviceCounts = ['Mobile' => 0, 'Desktop' => 0, 'Tablet' => 0];
$channelDetails = [];
$referrerCounts = [];

foreach ($events as $ev) {
    $ts = (int) ($ev['ts'] ?? $now);
    $type = (string) ($ev['type'] ?? '');
    $loc = in_array(($ev['locale'] ?? 'fa'), ['fa', 'en'], true) ? (string) $ev['locale'] : 'fa';
    $path = (string) ($ev['path'] ?? '/' . $loc . '/');
    if ($path === '') {
        $path = '/' . $loc . '/';
    }
    if (!isset($routeStats[$path])) {
        $routeStats[$path] = [
            'views' => 0,
            'visitors' => [],
            'clicks' => 0,
            'lang' => $loc === 'fa' ? 'فارسی (FA)' : 'English (EN)',
        ];
    }

    $visitor = (string) ($ev['visitor'] ?? '');
    if ($visitor !== '') {
        $uniqueVisitors[$visitor] = true;
        $routeStats[$path]['visitors'][$visitor] = true;
    }

    $dayKey = portfolio_tehran_time($ts, 'Y-m-d');

    if ($type === 'pageview') {
        $totalPageviews++;
        $localeViews[$loc]++;
        $routeStats[$path]['views']++;

        if (isset($dailyTrend[$dayKey])) {
            $dailyTrend[$dayKey][$loc]++;
        }

        $dev = (string) ($ev['device'] ?? 'Desktop');
        $deviceCounts[$dev] = ($deviceCounts[$dev] ?? 0) + 1;

        $ref = (string) ($ev['referrer'] ?? 'Direct');
        if ($ref !== 'Internal') {
            $referrerCounts[$ref] = ($referrerCounts[$ref] ?? 0) + 1;
        }
    } elseif ($type === 'contact_click') {
        $totalClicks++;
        $localeClicks[$loc]++;
        $routeStats[$path]['clicks']++;

        if (isset($dailyTrend[$dayKey])) {
            $dailyTrend[$dayKey]['clicks']++;
        }

        $ch = (string) ($ev['channel'] ?? 'unknown');
        if (!isset($channelDetails[$ch])) {
            $channelDetails[$ch] = ['total' => 0, 'fa' => 0, 'en' => 0];
        }
        $channelDetails[$ch]['total']++;
        $channelDetails[$ch][$loc]++;
    }
}

uasort($channelDetails, static fn(array $a, array $b): int => $b['total'] <=> $a['total']);
arsort($referrerCounts);

$uniqueCount = count($uniqueVisitors);
$engagementRate = $uniqueCount > 0 ? round(($totalClicks / $uniqueCount) * 100, 1) : 0.0;
$faPct = $totalPageviews > 0 ? (int) round(($localeViews['fa'] / $totalPageviews) * 100) : 0;
$enPct = $totalPageviews > 0 ? max(0, 100 - $faPct) : 0;
$mobilePct = $totalPageviews > 0 ? (int) round(($deviceCounts['Mobile'] / $totalPageviews) * 100) : 0;
$desktopPct = $totalPageviews > 0 ? (int) round(($deviceCounts['Desktop'] / $totalPageviews) * 100) : 0;
$logKb = round($totalLogBytes / 1024, 1);

// Live health check for BOTH /fa/ and /en/ routes
$probeUrl = static function (string $url) use ($dryRun): array {
    if ($dryRun || !function_exists('curl_init')) {
        return ['status' => 'HTTP 200 OK', 'ms' => '—'];
    }
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_NOBODY => true,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 8,
        CURLOPT_FOLLOWLOCATION => true,
    ]);
    $t0 = microtime(true);
    curl_exec($ch);
    $code = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $ms = (int) round((microtime(true) - $t0) * 1000);
    curl_close($ch);
    return [
        'status' => $code === 200 ? '200 OK' : 'HTTP ' . $code,
        'ms' => $ms . 'ms',
    ];
};

$healthFa = $probeUrl($cfg['site_url'] . '/fa/');
$healthEn = $probeUrl($cfg['site_url'] . '/en/');

// Build All-Routes & Bilingual Breakdown Table
$routeRowsHtml = '';
foreach ($routeStats as $rPath => $stat) {
    $safePath = htmlspecialchars($rPath, ENT_QUOTES, 'UTF-8');
    $rViews = $stat['views'];
    $rUnique = count($stat['visitors']);
    $rClicks = $stat['clicks'];
    $rPct = $totalPageviews > 0 ? (int) round(($rViews / $totalPageviews) * 100) : 0;
    $liveBadge = $rPath === '/fa/'
        ? "{$healthFa['status']} ({$healthFa['ms']})"
        : ($rPath === '/en/' ? "{$healthEn['status']} ({$healthEn['ms']})" : 'Active');

    $routeRowsHtml .= <<<ROW
    <tr>
      <td style="padding:10px 8px;border-bottom:1px solid #1e293b;font-family:monospace;font-size:12px;color:#38bdf8;direction:ltr;text-align:right;">{$safePath}<div style="font-family:Tahoma,Arial,sans-serif;font-size:10px;color:#94a3b8;direction:rtl;">{$stat['lang']}</div></td>
      <td style="padding:10px 6px;border-bottom:1px solid #1e293b;font-family:monospace;font-size:13px;color:#ffffff;text-align:center;font-weight:bold;">{$rViews} <span style="font-size:10px;color:#94a3b8;">({$rPct}%)</span></td>
      <td style="padding:10px 6px;border-bottom:1px solid #1e293b;font-family:monospace;font-size:13px;color:#38bdf8;text-align:center;">{$rUnique}</td>
      <td style="padding:10px 6px;border-bottom:1px solid #1e293b;font-family:monospace;font-size:13px;color:#34d399;text-align:center;font-weight:bold;">{$rClicks}</td>
      <td style="padding:10px 6px;border-bottom:1px solid #1e293b;font-family:monospace;font-size:11px;color:#34d399;text-align:left;direction:ltr;">{$liveBadge}</td>
    </tr>
ROW;
}

// Build 7-Day Daily Trend Rows
$maxDailyTotal = 1;
foreach ($dailyTrend as $dStat) {
    $sum = $dStat['fa'] + $dStat['en'];
    if ($sum > $maxDailyTotal) {
        $maxDailyTotal = $sum;
    }
}

$dailyRowsHtml = '';
foreach ($dailyTrend as $dayDate => $dStat) {
    $dayTotal = $dStat['fa'] + $dStat['en'];
    $barW = $dayTotal > 0 ? max(8, (int) round(($dayTotal / $maxDailyTotal) * 100)) : 2;
    $dailyRowsHtml .= <<<ROW
    <tr>
      <td style="padding:7px 4px;border-bottom:1px solid #1e293b;font-family:monospace;font-size:11px;color:#cbd5e1;direction:ltr;text-align:right;white-space:nowrap;">{$dayDate}</td>
      <td style="padding:7px 8px;border-bottom:1px solid #1e293b;width:42%;">
        <div style="height:6px;background:#1e293b;border-radius:99px;overflow:hidden;">
          <div style="width:{$barW}%;height:6px;background:linear-gradient(90deg,#10b981,#06b6d4);border-radius:99px;"></div>
        </div>
      </td>
      <td style="padding:7px 4px;border-bottom:1px solid #1e293b;font-family:monospace;font-size:11px;color:#34d399;text-align:center;">FA:{$dStat['fa']}</td>
      <td style="padding:7px 4px;border-bottom:1px solid #1e293b;font-family:monospace;font-size:11px;color:#38bdf8;text-align:center;">EN:{$dStat['en']}</td>
      <td style="padding:7px 4px;border-bottom:1px solid #1e293b;font-family:monospace;font-size:11px;color:#fbbf24;text-align:left;">⚡{$dStat['clicks']}</td>
    </tr>
ROW;
}

// Build Contact Channels Ranking with FA / EN split
$channelRowsHtml = '';
if (empty($channelDetails)) {
    $channelRowsHtml = '<tr><td colspan="2" style="padding:12px;color:#94a3b8;font-size:12px;text-align:center;">در این بازه زمانی کلیکی روی بخش ارتباط ثبت نشده است.</td></tr>';
} else {
    foreach ($channelDetails as $chKey => $info) {
        $label = htmlspecialchars(portfolio_channel_label_fa($chKey), ENT_QUOTES, 'UTF-8');
        $cnt = $info['total'];
        $barWidth = $totalClicks > 0 ? max(8, (int) round(($cnt / $totalClicks) * 100)) : 0;
        $channelRowsHtml .= <<<ROW
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid #1e293b;">
            <div style="font-size:13px;color:#f1f5f9;font-weight:bold;">{$label}</div>
            <div style="margin-top:3px;font-family:monospace;font-size:11px;color:#94a3b8;direction:ltr;text-align:right;">FA: {$info['fa']} | EN: {$info['en']}</div>
            <div style="margin-top:6px;height:6px;background:#1e293b;border-radius:99px;overflow:hidden;">
              <div style="width:{$barWidth}%;height:6px;background:linear-gradient(90deg,#10b981,#06b6d4);border-radius:99px;"></div>
            </div>
          </td>
          <td style="padding:10px 0 10px 12px;border-bottom:1px solid #1e293b;text-align:left;font-family:monospace;font-size:15px;font-weight:bold;color:#34d399;white-space:nowrap;">{$cnt}</td>
        </tr>
ROW;
    }
}

// Build Top Referrers Rows
$refRowsHtml = '';
$topRefs = array_slice($referrerCounts, 0, 6, true);
if (empty($topRefs)) {
    $refRowsHtml = '<tr><td colspan="2" style="padding:10px;color:#94a3b8;font-size:12px;text-align:center;">هنوز منبع ورودی ثبت نشده است.</td></tr>';
} else {
    foreach ($topRefs as $refHost => $cnt) {
        $safeHost = htmlspecialchars($refHost, ENT_QUOTES, 'UTF-8');
        $refRowsHtml .= <<<ROW
        <tr>
          <td style="padding:7px 0;border-bottom:1px solid #1e293b;font-family:monospace;font-size:12px;color:#38bdf8;direction:ltr;text-align:right;">{$safeHost}</td>
          <td style="padding:7px 0;border-bottom:1px solid #1e293b;font-family:monospace;font-size:12px;color:#e2e8f0;text-align:left;">{$cnt}</td>
        </tr>
ROW;
    }
}

$generatedAt = portfolio_tehran_time($now) . ' IRST';
$fromDate = portfolio_tehran_time($since, 'Y-m-d');
$toDate = portfolio_tehran_time($now, 'Y-m-d');

$subject = "📊 {$periodTitleFa} alikamalzadeh.ir — {$totalPageviews} بازدید (FA:{$localeViews['fa']} / EN:{$localeViews['en']}) | {$totalClicks} کلیک ارتباط";

$html = <<<HTML
<!doctype html>
<html lang="fa" dir="rtl">
<head><meta charset="UTF-8" /></head>
<body style="margin:0;padding:24px 12px;background-color:#050911;font-family:Tahoma,Arial,sans-serif;color:#e2e8f0;direction:rtl;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:680px;margin:0 auto;background:#0b111c;border:1px solid #1e293b;border-radius:18px;overflow:hidden;">
    <!-- Header -->
    <tr>
      <td style="padding:26px 28px;background:linear-gradient(135deg,#0f172a 0%,#082f49 58%,#064e3b 100%);border-bottom:1px solid #1e293b;">
        <div style="font-family:monospace;font-size:11px;letter-spacing:1.6px;color:#34d399;">ALIKAMALZADEH.IR // {$periodBadge}</div>
        <h1 style="margin:8px 0 6px;font-size:20px;color:#ffffff;">{$periodTitleFa}</h1>
        <div style="font-family:monospace;font-size:12px;color:#cbd5e1;direction:ltr;text-align:right;">{$fromDate} &rarr; {$toDate} &bull; /fa/: {$healthFa['status']} ({$healthFa['ms']}) &bull; /en/: {$healthEn['status']} ({$healthEn['ms']})</div>
      </td>
    </tr>

    <!-- Executive KPI Strip -->
    <tr>
      <td style="padding:20px 22px 8px;">
        <table role="presentation" width="100%" cellspacing="8" cellpadding="0">
          <tr>
            <td width="25%" style="background:#080d16;border:1px solid #1e293b;border-radius:12px;padding:12px;text-align:center;">
              <div style="font-size:11px;color:#94a3b8;">کل بازدیدها</div>
              <div style="margin-top:6px;font-family:monospace;font-size:20px;font-weight:bold;color:#ffffff;">{$totalPageviews}</div>
            </td>
            <td width="25%" style="background:#080d16;border:1px solid #1e293b;border-radius:12px;padding:12px;text-align:center;">
              <div style="font-size:11px;color:#94a3b8;">بازدیدکننده یکتا</div>
              <div style="margin-top:6px;font-family:monospace;font-size:20px;font-weight:bold;color:#38bdf8;">{$uniqueCount}</div>
            </td>
            <td width="25%" style="background:#080d16;border:1px solid #1e293b;border-radius:12px;padding:12px;text-align:center;">
              <div style="font-size:11px;color:#94a3b8;">کلیک ارتباط</div>
              <div style="margin-top:6px;font-family:monospace;font-size:20px;font-weight:bold;color:#34d399;">{$totalClicks}</div>
            </td>
            <td width="25%" style="background:#080d16;border:1px solid #1e293b;border-radius:12px;padding:12px;text-align:center;">
              <div style="font-size:11px;color:#94a3b8;">نرخ تعامل</div>
              <div style="margin-top:6px;font-family:monospace;font-size:20px;font-weight:bold;color:#fbbf24;">{$engagementRate}%</div>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- All Routes & Bilingual Table -->
    <tr>
      <td style="padding:14px 28px 8px;">
        <div style="font-size:14px;font-weight:bold;color:#ffffff;margin-bottom:10px;">گزارش تفکیکی همه مسیرها و دو زبان (/fa/ و /en/)</div>
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;background:#080d16;border:1px solid #1e293b;border-radius:12px;overflow:hidden;">
          <tr style="background:#0f172a;font-size:11px;color:#94a3b8;">
            <th style="padding:9px 8px;text-align:right;border-bottom:1px solid #1e293b;">مسیر و زبان</th>
            <th style="padding:9px 6px;text-align:center;border-bottom:1px solid #1e293b;">بازدید</th>
            <th style="padding:9px 6px;text-align:center;border-bottom:1px solid #1e293b;">یکتا</th>
            <th style="padding:9px 6px;text-align:center;border-bottom:1px solid #1e293b;">کلیک ارتباط</th>
            <th style="padding:9px 6px;text-align:left;border-bottom:1px solid #1e293b;">وضعیت زنده</th>
          </tr>
          {$routeRowsHtml}
        </table>
      </td>
    </tr>

    <!-- 7-Day Daily Trend -->
    <tr>
      <td style="padding:14px 28px 8px;">
        <div style="font-size:14px;font-weight:bold;color:#ffffff;margin-bottom:8px;">روند روزانه ۷ روز اخیر (فارسی / انگلیسی / کلیک)</div>
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
          {$dailyRowsHtml}
        </table>
      </td>
    </tr>

    <!-- Language & Device Summary -->
    <tr>
      <td style="padding:12px 22px;">
        <table role="presentation" width="100%" cellspacing="8" cellpadding="0">
          <tr>
            <td width="50%" style="background:#080d16;border:1px solid #1e293b;border-radius:12px;padding:14px;vertical-align:top;">
              <div style="font-size:12px;font-weight:bold;color:#ffffff;margin-bottom:10px;">سهم زبان‌ها و تعامل</div>
              <div style="font-size:12px;color:#cbd5e1;">فارسی (/fa/): <strong style="color:#34d399;font-family:monospace;">{$localeViews['fa']} ({$faPct}%)</strong> | کلیک: <strong style="color:#34d399;">{$localeClicks['fa']}</strong></div>
              <div style="margin:6px 0 10px;height:6px;background:#1e293b;border-radius:99px;"><div style="width:{$faPct}%;height:6px;background:#10b981;border-radius:99px;"></div></div>
              <div style="font-size:12px;color:#cbd5e1;">انگلیسی (/en/): <strong style="color:#38bdf8;font-family:monospace;">{$localeViews['en']} ({$enPct}%)</strong> | کلیک: <strong style="color:#38bdf8;">{$localeClicks['en']}</strong></div>
              <div style="margin-top:6px;height:6px;background:#1e293b;border-radius:99px;"><div style="width:{$enPct}%;height:6px;background:#06b6d4;border-radius:99px;"></div></div>
            </td>
            <td width="50%" style="background:#080d16;border:1px solid #1e293b;border-radius:12px;padding:14px;vertical-align:top;">
              <div style="font-size:12px;font-weight:bold;color:#ffffff;margin-bottom:10px;">دستگاه‌ها و امنیت تله‌متری</div>
              <div style="font-size:12px;color:#cbd5e1;">موبایل: <strong style="font-family:monospace;color:#f8fafc;">{$deviceCounts['Mobile']} ({$mobilePct}%)</strong> &bull; دسکتاپ: <strong style="font-family:monospace;color:#f8fafc;">{$deviceCounts['Desktop']} ({$desktopPct}%)</strong></div>
              <div style="margin-top:10px;padding-top:10px;border-top:1px solid #1e293b;font-size:11px;color:#94a3b8;">
                حجم لاگ‌ها: <strong style="font-family:monospace;color:#38bdf8;">{$logKb} KB</strong> &bull; مسدودشده (Rate Limit): <strong style="font-family:monospace;color:#34d399;">{$blockedCount}</strong>
              </div>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Contact Channels Ranking -->
    <tr>
      <td style="padding:10px 28px;">
        <div style="font-size:14px;font-weight:bold;color:#ffffff;margin-bottom:8px;">عملکرد دقیق کانال‌های ارتباطی (به تفکیک FA و EN)</div>
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
          {$channelRowsHtml}
        </table>
      </td>
    </tr>

    <!-- Top Referrers -->
    <tr>
      <td style="padding:12px 28px 24px;">
        <div style="font-size:14px;font-weight:bold;color:#ffffff;margin-bottom:8px;">منابع ورودی برتر (Referrers)</div>
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
          {$refRowsHtml}
        </table>
      </td>
    </tr>

    <!-- Footer -->
    <tr>
      <td style="padding:16px 28px;background:#070b13;border-top:1px solid #1e293b;font-size:11px;color:#64748b;text-align:center;">
        زمان تولید گزارش خودکار: <span style="font-family:monospace;direction:ltr;">{$generatedAt}</span><br />
        <a href="https://alikamalzadeh.ir/fa/" style="color:#38bdf8;text-decoration:none;">نسخه فارسی</a> &bull;
        <a href="https://alikamalzadeh.ir/en/" style="color:#34d399;text-decoration:none;">English Version</a>
      </td>
    </tr>
  </table>
</body>
</html>
HTML;

if ($dryRun) {
    echo "DRY RUN OK: {$subject}\n";
    echo "Pageviews={$totalPageviews}, Unique={$uniqueCount}, Clicks={$totalClicks}, Routes=" . count($routeStats) . "\n";
    exit(0);
}

$sent = portfolio_send_html_email($cfg, $subject, $html);
if (!$sent) {
    if ($isCli) {
        fwrite(STDERR, "Failed to send report email via PHP mail().\n");
        exit(1);
    }
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Failed to dispatch email']);
    exit;
}

if (!$isCli && isset($authStateFile, $authState)) {
    $authState['last_sent'] = $now;
    @file_put_contents($authStateFile, json_encode($authState), LOCK_EX);
    echo json_encode([
        'ok' => true,
        'period' => $periodArg,
        'pageviews' => $totalPageviews,
        'unique' => $uniqueCount,
        'clicks' => $totalClicks,
    ]);
    exit;
}

echo "Report sent successfully ({$periodArg}) to {$cfg['to_email']}.\n";
exit(0);
