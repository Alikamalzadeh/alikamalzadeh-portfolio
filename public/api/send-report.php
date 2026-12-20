<?php
declare(strict_types=1);

/**
 * Automated Weekly / Monthly Executive HTML Digest Report
 * Run via DirectAdmin Cron Job (CLI only):
 *   Weekly:  /usr/local/bin/php /home/alikamal/domains/alikamalzadeh.ir/public_html/api/send-report.php weekly
 *   Monthly: /usr/local/bin/php /home/alikamal/domains/alikamalzadeh.ir/public_html/api/send-report.php monthly
 */

if (PHP_SAPI !== 'cli') {
    http_response_code(403);
    header('Content-Type: text/plain; charset=UTF-8');
    echo 'Forbidden: CLI execution only.';
    exit(1);
}

require_once __DIR__ . '/lib.php';

$cfg = portfolio_load_config();
date_default_timezone_set($cfg['timezone']);

$periodArg = strtolower((string) ($argv[1] ?? 'weekly'));
$isMonthly = ($periodArg === 'monthly');
$dryRun = in_array('--dry-run', $argv, true);

$days = $isMonthly ? 30 : 7;
$periodTitleFa = $isMonthly ? 'گزارش ماهانه (۳۰ روز گذشته)' : 'گزارش هفتگی (۷ روز گذشته)';
$periodBadge = $isMonthly ? 'MONTHLY DIGEST // 30D' : 'WEEKLY DIGEST // 7D';

$now = time();
$since = $now - ($days * 86400);

// Load events across all JSONL files that overlap the time window
$events = [];
$dataDir = $cfg['data_dir'];
if (is_dir($dataDir)) {
    $files = glob($dataDir . '/events-*.jsonl') ?: [];
    sort($files);
    foreach ($files as $file) {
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

$totalPageviews = 0;
$totalClicks = 0;
$uniqueVisitors = [];
$localeCounts = ['fa' => 0, 'en' => 0];
$deviceCounts = ['Mobile' => 0, 'Desktop' => 0, 'Tablet' => 0];
$channelCounts = [];
$referrerCounts = [];

foreach ($events as $ev) {
    $type = (string) ($ev['type'] ?? '');
    $visitor = (string) ($ev['visitor'] ?? '');
    if ($visitor !== '') {
        $uniqueVisitors[$visitor] = true;
    }

    if ($type === 'pageview') {
        $totalPageviews++;
        $loc = (string) ($ev['locale'] ?? 'fa');
        if (isset($localeCounts[$loc])) {
            $localeCounts[$loc]++;
        }
        $dev = (string) ($ev['device'] ?? 'Desktop');
        if (!isset($deviceCounts[$dev])) {
            $deviceCounts[$dev] = 0;
        }
        $deviceCounts[$dev]++;

        $ref = (string) ($ev['referrer'] ?? 'Direct');
        if ($ref !== 'Internal') {
            $referrerCounts[$ref] = ($referrerCounts[$ref] ?? 0) + 1;
        }
    } elseif ($type === 'contact_click') {
        $totalClicks++;
        $ch = (string) ($ev['channel'] ?? 'unknown');
        $channelCounts[$ch] = ($channelCounts[$ch] ?? 0) + 1;
    }
}

arsort($channelCounts);
arsort($referrerCounts);
$uniqueCount = count($uniqueVisitors);
$engagementRate = $uniqueCount > 0 ? round(($totalClicks / $uniqueCount) * 100, 1) : 0.0;

$faPct = $totalPageviews > 0 ? (int) round(($localeCounts['fa'] / $totalPageviews) * 100) : 0;
$enPct = $totalPageviews > 0 ? max(0, 100 - $faPct) : 0;

$mobilePct = $totalPageviews > 0 ? (int) round(($deviceCounts['Mobile'] / $totalPageviews) * 100) : 0;
$desktopPct = $totalPageviews > 0 ? (int) round(($deviceCounts['Desktop'] / $totalPageviews) * 100) : 0;

// Quick live site health check
$healthStatus = 'OK';
$healthLatency = 'N/A';
if (function_exists('curl_init') && !$dryRun) {
    $ch = curl_init($cfg['site_url'] . '/fa/');
    curl_setopt_array($ch, [
        CURLOPT_NOBODY => true,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 8,
        CURLOPT_FOLLOWLOCATION => true,
    ]);
    $t0 = microtime(true);
    curl_exec($ch);
    $httpCode = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $ms = (int) round((microtime(true) - $t0) * 1000);
    curl_close($ch);
    $healthStatus = $httpCode === 200 ? 'HTTP 200 OK' : 'HTTP ' . $httpCode;
    $healthLatency = $ms . 'ms';
}

// Build top channels rows
$channelRowsHtml = '';
if (empty($channelCounts)) {
    $channelRowsHtml = '<tr><td colspan="2" style="padding:12px;color:#94a3b8;font-size:12px;text-align:center;">در این بازه زمانی کلیکی روی بخش ارتباط ثبت نشده است.</td></tr>';
} else {
    foreach ($channelCounts as $chKey => $cnt) {
        $label = htmlspecialchars(portfolio_channel_label_fa($chKey), ENT_QUOTES, 'UTF-8');
        $barWidth = $totalClicks > 0 ? max(8, (int) round(($cnt / $totalClicks) * 100)) : 0;
        $channelRowsHtml .= <<<ROW
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid #1e293b;">
            <div style="font-size:13px;color:#f1f5f9;font-weight:bold;">{$label}</div>
            <div style="margin-top:6px;height:6px;background:#1e293b;border-radius:99px;overflow:hidden;">
              <div style="width:{$barWidth}%;height:6px;background:linear-gradient(90deg,#10b981,#06b6d4);border-radius:99px;"></div>
            </div>
          </td>
          <td style="padding:10px 0 10px 12px;border-bottom:1px solid #1e293b;text-align:left;font-family:monospace;font-size:14px;font-weight:bold;color:#34d399;white-space:nowrap;">{$cnt}</td>
        </tr>
ROW;
    }
}

// Build top referrers rows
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

$generatedAt = portfolio_tehran_time($now);
$fromDate = date('Y-m-d', $since);
$toDate = date('Y-m-d', $now);

$subject = "📊 {$periodTitleFa} وب‌سایت alikamalzadeh.ir — {$totalPageviews} بازدید | {$totalClicks} کلیک ارتباط";

$html = <<<HTML
<!doctype html>
<html lang="fa" dir="rtl">
<head><meta charset="UTF-8" /></head>
<body style="margin:0;padding:24px 12px;background-color:#050911;font-family:Tahoma,Arial,sans-serif;color:#e2e8f0;direction:rtl;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;margin:0 auto;background:#0b111c;border:1px solid #1e293b;border-radius:18px;overflow:hidden;">
    <!-- Header -->
    <tr>
      <td style="padding:26px 28px;background:linear-gradient(135deg,#0f172a 0%,#082f49 60%,#064e3b 100%);border-bottom:1px solid #1e293b;">
        <div style="font-family:monospace;font-size:11px;letter-spacing:1.6px;color:#34d399;">ALIKAMALZADEH.IR // {$periodBadge}</div>
        <h1 style="margin:8px 0 6px;font-size:20px;color:#ffffff;">{$periodTitleFa}</h1>
        <div style="font-family:monospace;font-size:12px;color:#cbd5e1;direction:ltr;text-align:right;">{$fromDate} &rarr; {$toDate} &bull; {$healthStatus} ({$healthLatency})</div>
      </td>
    </tr>

    <!-- KPI Strip -->
    <tr>
      <td style="padding:22px 24px 10px;">
        <table role="presentation" width="100%" cellspacing="8" cellpadding="0">
          <tr>
            <td width="33%" style="background:#080d16;border:1px solid #1e293b;border-radius:12px;padding:14px;text-align:center;">
              <div style="font-size:11px;color:#94a3b8;">کل بازدیدها</div>
              <div style="margin-top:6px;font-family:monospace;font-size:22px;font-weight:bold;color:#ffffff;">{$totalPageviews}</div>
            </td>
            <td width="33%" style="background:#080d16;border:1px solid #1e293b;border-radius:12px;padding:14px;text-align:center;">
              <div style="font-size:11px;color:#94a3b8;">بازدیدکننده یکتا</div>
              <div style="margin-top:6px;font-family:monospace;font-size:22px;font-weight:bold;color:#38bdf8;">{$uniqueCount}</div>
            </td>
            <td width="33%" style="background:#080d16;border:1px solid #1e293b;border-radius:12px;padding:14px;text-align:center;">
              <div style="font-size:11px;color:#94a3b8;">کلیک بخش ارتباط</div>
              <div style="margin-top:6px;font-family:monospace;font-size:22px;font-weight:bold;color:#34d399;">{$totalClicks}</div>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Language & Device Breakdown -->
    <tr>
      <td style="padding:10px 24px;">
        <table role="presentation" width="100%" cellspacing="8" cellpadding="0">
          <tr>
            <td width="50%" style="background:#080d16;border:1px solid #1e293b;border-radius:12px;padding:14px;vertical-align:top;">
              <div style="font-size:12px;font-weight:bold;color:#ffffff;margin-bottom:10px;">تفکیک زبان بازدیدکنندگان</div>
              <div style="font-size:12px;color:#cbd5e1;">فارسی (/fa/): <strong style="color:#34d399;font-family:monospace;">{$localeCounts['fa']} ({$faPct}%)</strong></div>
              <div style="margin:6px 0 10px;height:6px;background:#1e293b;border-radius:99px;"><div style="width:{$faPct}%;height:6px;background:#10b981;border-radius:99px;"></div></div>
              <div style="font-size:12px;color:#cbd5e1;">انگلیسی (/en/): <strong style="color:#38bdf8;font-family:monospace;">{$localeCounts['en']} ({$enPct}%)</strong></div>
              <div style="margin-top:6px;height:6px;background:#1e293b;border-radius:99px;"><div style="width:{$enPct}%;height:6px;background:#06b6d4;border-radius:99px;"></div></div>
            </td>
            <td width="50%" style="background:#080d16;border:1px solid #1e293b;border-radius:12px;padding:14px;vertical-align:top;">
              <div style="font-size:12px;font-weight:bold;color:#ffffff;margin-bottom:10px;">دستگاه‌ها و نرخ تعامل</div>
              <div style="font-size:12px;color:#cbd5e1;">موبایل: <strong style="font-family:monospace;color:#f8fafc;">{$deviceCounts['Mobile']} ({$mobilePct}%)</strong></div>
              <div style="margin-top:6px;font-size:12px;color:#cbd5e1;">دسکتاپ: <strong style="font-family:monospace;color:#f8fafc;">{$deviceCounts['Desktop']} ({$desktopPct}%)</strong></div>
              <div style="margin-top:12px;padding-top:10px;border-top:1px solid #1e293b;font-size:12px;color:#94a3b8;">
                نرخ تعامل بخش ارتباط: <strong style="color:#34d399;font-family:monospace;">{$engagementRate}%</strong>
              </div>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Contact Channels Ranking -->
    <tr>
      <td style="padding:12px 28px;">
        <div style="font-size:14px;font-weight:bold;color:#ffffff;margin-bottom:8px;">عملکرد کانال‌های ارتباطی</div>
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
        زمان تولید گزارش: <span style="font-family:monospace;direction:ltr;">{$generatedAt}</span><br />
        <a href="https://alikamalzadeh.ir/fa/" style="color:#38bdf8;text-decoration:none;">مشاهده وب‌سایت زنده alikamalzadeh.ir</a>
      </td>
    </tr>
  </table>
</body>
</html>
HTML;

if ($dryRun) {
    echo "DRY RUN OK: {$subject}\n";
    echo "Pageviews={$totalPageviews}, Unique={$uniqueCount}, Clicks={$totalClicks}\n";
    exit(0);
}

$sent = portfolio_send_html_email($cfg, $subject, $html);
if (!$sent) {
    fwrite(STDERR, "Failed to send report email via PHP mail().\n");
    exit(1);
}

echo "Report sent successfully ({$periodArg}) to {$cfg['to_email']}.\n";
exit(0);
