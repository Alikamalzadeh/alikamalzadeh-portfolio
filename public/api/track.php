<?php
declare(strict_types=1);

/**
 * Hardened Analytics & Instant Contact-Click Email Alert Endpoint
 * POST /api/track.php
 */

require_once __DIR__ . '/lib.php';

header('Content-Type: application/json; charset=UTF-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('X-Content-Type-Options: nosniff');

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method Not Allowed']);
    exit;
}

$cfg = portfolio_load_config();
date_default_timezone_set($cfg['timezone']);

// Enforce same-origin browser request (blocks cross-site forged POSTs)
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$refererHeader = $_SERVER['HTTP_REFERER'] ?? '';
$secFetchSite = strtolower((string) ($_SERVER['HTTP_SEC_FETCH_SITE'] ?? ''));

if ($secFetchSite !== '' && !in_array($secFetchSite, ['same-origin', 'same-site', 'none'], true)) {
    http_response_code(403);
    echo json_encode(['ok' => false, 'error' => 'Cross-site request blocked']);
    exit;
}

if ($origin !== '' && !in_array($origin, $cfg['allowed_origins'], true)) {
    http_response_code(403);
    echo json_encode(['ok' => false, 'error' => 'Forbidden Origin']);
    exit;
}

if ($origin === '' && $refererHeader !== '') {
    $refHost = strtolower((string) parse_url($refererHeader, PHP_URL_HOST));
    if ($refHost !== 'alikamalzadeh.ir' && $refHost !== 'www.alikamalzadeh.ir') {
        http_response_code(403);
        echo json_encode(['ok' => false, 'error' => 'Forbidden Referer']);
        exit;
    }
}

$ua = substr((string) ($_SERVER['HTTP_USER_AGENT'] ?? ''), 0, 300);
if (portfolio_is_bot($ua)) {
    http_response_code(204);
    exit;
}

$raw = file_get_contents('php://input');
if ($raw === false || strlen($raw) > 2048) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Invalid payload']);
    exit;
}

$payload = json_decode($raw, true);
if (!is_array($payload)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Invalid JSON']);
    exit;
}

$type = (string) ($payload['type'] ?? '');
if ($type !== 'pageview' && $type !== 'contact_click') {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Unsupported event type']);
    exit;
}

$locale = in_array(($payload['locale'] ?? 'fa'), ['fa', 'en'], true) ? (string) $payload['locale'] : 'fa';

// Normalize path strictly
$rawPath = (string) ($payload['path'] ?? '/' . $locale . '/');
$path = '/' . trim(preg_replace('/[^a-zA-Z0-9\/_\-]/', '', $rawPath), '/') . '/';
if ($path === '//') {
    $path = '/';
}
$path = substr($path, 0, 80);

// Strict allowlist validation for contact channels (prevents arbitrary text injection)
$channel = (string) ($payload['channel'] ?? '');
$allowedChannels = portfolio_allowed_channels();
if ($type === 'contact_click') {
    if (!isset($allowedChannels[$channel])) {
        http_response_code(400);
        echo json_encode(['ok' => false, 'error' => 'Unknown contact channel']);
        exit;
    }
} else {
    $channel = '';
}

$referrer = portfolio_parse_referrer_host((string) ($payload['referrer'] ?? ''), 'alikamalzadeh.ir');
$device = portfolio_detect_device($ua);
$now = time();

// Privacy-preserving hashes (raw IP is never stored on disk)
$ip = portfolio_client_ip();
$ipHash = substr(hash('sha256', 'ip|' . gmdate('Y-m-d') . '|' . $ip), 0, 16);
$visitorHash = substr(hash('sha256', gmdate('Y-m-d') . '|' . $ip . '|' . $ua), 0, 16);

// Load & enforce rate limits (disk-flood & email-bombing protection)
portfolio_ensure_data_dir($cfg['data_dir']);
$rateFile = $cfg['data_dir'] . '/rate-limit.json';
$state = [
    'hour_window' => [],
    'cooldowns' => [],
    'ip_events' => [],
    'ip_alerts' => [],
    'blocked_count' => 0,
];

if (is_file($rateFile)) {
    $decoded = json_decode((string) @file_get_contents($rateFile), true);
    if (is_array($decoded)) {
        $state = array_merge($state, $decoded);
    }
}

$pruneHour = static fn(array $list): array => array_values(array_filter(
    $list,
    static fn($t): bool => is_int($t) && ($now - $t) < 3600
));

$state['hour_window'] = $pruneHour($state['hour_window'] ?? []);
foreach ($state['cooldowns'] as $k => $t) {
    if (!is_int($t) || ($now - $t) > (int) $cfg['cooldown_seconds_per_visitor_channel']) {
        unset($state['cooldowns'][$k]);
    }
}
foreach ($state['ip_events'] as $k => $list) {
    $pruned = is_array($list) ? $pruneHour($list) : [];
    if (empty($pruned)) {
        unset($state['ip_events'][$k]);
    } else {
        $state['ip_events'][$k] = $pruned;
    }
}
foreach ($state['ip_alerts'] as $k => $list) {
    $pruned = is_array($list) ? $pruneHour($list) : [];
    if (empty($pruned)) {
        unset($state['ip_alerts'][$k]);
    } else {
        $state['ip_alerts'][$k] = $pruned;
    }
}

$ipEvents = $state['ip_events'][$ipHash] ?? [];
if (count($ipEvents) >= (int) ($cfg['max_events_per_ip_per_hour'] ?? 60)) {
    $state['blocked_count'] = (int) ($state['blocked_count'] ?? 0) + 1;
    @file_put_contents($rateFile, json_encode($state), LOCK_EX);
    http_response_code(429);
    echo json_encode(['ok' => false, 'error' => 'Rate limit exceeded']);
    exit;
}

$ipEvents[] = $now;
$state['ip_events'][$ipHash] = $ipEvents;

$event = [
    'ts' => $now,
    'type' => $type,
    'locale' => $locale,
    'path' => $path,
    'channel' => $channel,
    'device' => $device,
    'referrer' => $referrer,
    'visitor' => $visitorHash,
];

portfolio_append_event($cfg, $event);

$emailed = false;

if ($type === 'contact_click' && $channel !== '' && !empty($cfg['enable_instant_alerts'])) {
    $shouldSend = true;
    $cooldownKey = $visitorHash . ':' . $channel;
    $ipAlerts = $state['ip_alerts'][$ipHash] ?? [];

    if (isset($state['cooldowns'][$cooldownKey])) {
        $shouldSend = false;
    }
    if (count($ipAlerts) >= (int) ($cfg['max_alerts_per_ip_per_hour'] ?? 5)) {
        $shouldSend = false;
    }
    if (count($state['hour_window']) >= (int) $cfg['max_alerts_per_hour']) {
        $shouldSend = false;
    }

    if ($shouldSend) {
        $labelFa = portfolio_channel_label_fa($channel);
        $timeStr = portfolio_tehran_time($now) . ' IRST';
        $langLabel = $locale === 'fa' ? 'فارسی (/fa/)' : 'English (/en/)';

        $subject = "🔔 تعامل جدید در سایت: {$labelFa}";
        $safeLabel = htmlspecialchars($labelFa, ENT_QUOTES, 'UTF-8');
        $safeChannel = htmlspecialchars($channel, ENT_QUOTES, 'UTF-8');
        $safeRef = htmlspecialchars($referrer, ENT_QUOTES, 'UTF-8');
        $safeDevice = htmlspecialchars($device, ENT_QUOTES, 'UTF-8');
        $safePath = htmlspecialchars($path, ENT_QUOTES, 'UTF-8');

        $html = <<<HTML
<!doctype html>
<html lang="fa" dir="rtl">
<head><meta charset="UTF-8" /></head>
<body style="margin:0;padding:24px;background-color:#050911;font-family:Tahoma,Arial,sans-serif;color:#e2e8f0;direction:rtl;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:580px;margin:0 auto;background:#0b111c;border:1px solid #1e293b;border-radius:16px;overflow:hidden;">
    <tr>
      <td style="padding:22px 24px;background:linear-gradient(135deg,#0f172a 0%,#082f49 100%);border-bottom:1px solid #1e293b;">
        <div style="font-family:monospace;font-size:11px;letter-spacing:1.5px;color:#34d399;">ALIKAMALZADEH.IR // CONTACT ALERT</div>
        <h1 style="margin:8px 0 0;font-size:18px;color:#ffffff;">یک بازدیدکننده روی بخش ارتباط کلیک کرد</h1>
      </td>
    </tr>
    <tr>
      <td style="padding:22px 24px;">
        <div style="background:#080d16;border:1px solid #1e293b;border-radius:12px;padding:14px 16px;margin-bottom:16px;">
          <div style="font-size:11px;color:#94a3b8;">کانال انتخاب‌شده</div>
          <div style="margin-top:6px;font-size:15px;font-weight:bold;color:#34d399;">{$safeLabel}</div>
          <div style="margin-top:4px;font-family:monospace;font-size:11px;color:#38bdf8;direction:ltr;text-align:right;">event: {$safeChannel}</div>
        </div>
        <table role="presentation" width="100%" cellspacing="0" cellpadding="6" style="font-size:13px;color:#cbd5e1;border-collapse:collapse;">
          <tr>
            <td style="color:#94a3b8;width:36%;border-bottom:1px solid #1e293b;">زمان دقیق:</td>
            <td style="font-family:monospace;direction:ltr;text-align:left;border-bottom:1px solid #1e293b;">{$timeStr}</td>
          </tr>
          <tr>
            <td style="color:#94a3b8;border-bottom:1px solid #1e293b;">زبان و مسیر:</td>
            <td style="border-bottom:1px solid #1e293b;">{$langLabel} — <span style="font-family:monospace;direction:ltr;">{$safePath}</span></td>
          </tr>
          <tr>
            <td style="color:#94a3b8;border-bottom:1px solid #1e293b;">نوع دستگاه:</td>
            <td style="font-family:monospace;border-bottom:1px solid #1e293b;">{$safeDevice}</td>
          </tr>
          <tr>
            <td style="color:#94a3b8;">منبع ورود (Referrer):</td>
            <td style="font-family:monospace;color:#38bdf8;">{$safeRef}</td>
          </tr>
        </table>
      </td>
    </tr>
    <tr>
      <td style="padding:14px 24px;background:#070b13;border-top:1px solid #1e293b;font-size:11px;color:#64748b;text-align:center;">
        ارسال خودکار از سیستم تله‌متری وب‌سایت شخصی علی کمال‌زاده — <a href="https://alikamalzadeh.ir" style="color:#38bdf8;text-decoration:none;">alikamalzadeh.ir</a>
      </td>
    </tr>
  </table>
</body>
</html>
HTML;

        $emailed = portfolio_send_html_email($cfg, $subject, $html);
        if ($emailed) {
            $state['cooldowns'][$cooldownKey] = $now;
            $state['hour_window'][] = $now;
            $ipAlerts[] = $now;
            $state['ip_alerts'][$ipHash] = $ipAlerts;
        }
    }
}

@file_put_contents($rateFile, json_encode($state), LOCK_EX);
echo json_encode(['ok' => true, 'notified' => $emailed]);
