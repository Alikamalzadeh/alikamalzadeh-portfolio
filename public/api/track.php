<?php
declare(strict_types=1);

/**
 * Lightweight Analytics & Instant Contact-Click Email Alert Endpoint
 * POST /api/track.php
 */

require_once __DIR__ . '/lib.php';

header('Content-Type: application/json; charset=UTF-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method Not Allowed']);
    exit;
}

$cfg = portfolio_load_config();
date_default_timezone_set($cfg['timezone']);

// Basic origin verification (allows same-origin browser requests)
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && !in_array($origin, $cfg['allowed_origins'], true)) {
    http_response_code(403);
    echo json_encode(['ok' => false, 'error' => 'Forbidden Origin']);
    exit;
}

$ua = substr((string) ($_SERVER['HTTP_USER_AGENT'] ?? ''), 0, 300);
if (portfolio_is_bot($ua)) {
    http_response_code(204);
    exit;
}

$raw = file_get_contents('php://input');
if ($raw === false || strlen($raw) > 4096) {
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
$path = substr(preg_replace('/[^a-zA-Z0-9\/_\-#]/', '', (string) ($payload['path'] ?? '/fa/')), 0, 120);
$channel = substr(preg_replace('/[^a-zA-Z0-9_\-]/', '', (string) ($payload['channel'] ?? '')), 0, 64);
$referrer = portfolio_parse_referrer_host((string) ($payload['referrer'] ?? ''), 'alikamalzadeh.ir');
$device = portfolio_detect_device($ua);
$now = time();

// Privacy-preserving daily visitor hash (never writes raw IP to analytics archive)
$ip = portfolio_client_ip();
$visitorHash = substr(hash('sha256', gmdate('Y-m-d') . '|' . $ip . '|' . $ua), 0, 16);

$event = [
    'ts' => $now,
    'type' => $type,
    'locale' => $locale,
    'path' => $path,
    'channel' => $type === 'contact_click' ? $channel : '',
    'device' => $device,
    'referrer' => $referrer,
    'visitor' => $visitorHash,
];

portfolio_append_event($cfg['data_dir'], $event);

$emailed = false;

if ($type === 'contact_click' && $channel !== '' && !empty($cfg['enable_instant_alerts'])) {
    $shouldSend = true;
    $rateFile = $cfg['data_dir'] . '/rate-limit.json';
    portfolio_ensure_data_dir($cfg['data_dir']);

    $state = ['hour_window' => [], 'cooldowns' => []];
    if (is_file($rateFile)) {
        $decoded = json_decode((string) @file_get_contents($rateFile), true);
        if (is_array($decoded)) {
            $state = array_merge($state, $decoded);
        }
    }

    // Prune timestamps older than 1 hour
    $state['hour_window'] = array_values(array_filter(
        $state['hour_window'],
        static fn($t): bool => is_int($t) && ($now - $t) < 3600
    ));
    foreach ($state['cooldowns'] as $k => $t) {
        if (!is_int($t) || ($now - $t) > (int) $cfg['cooldown_seconds_per_visitor_channel']) {
            unset($state['cooldowns'][$k]);
        }
    }

    $cooldownKey = $visitorHash . ':' . $channel;
    if (isset($state['cooldowns'][$cooldownKey])) {
        $shouldSend = false;
    }
    if (count($state['hour_window']) >= (int) $cfg['max_alerts_per_hour']) {
        $shouldSend = false;
    }

    if ($shouldSend) {
        $labelFa = portfolio_channel_label_fa($channel);
        $timeStr = portfolio_tehran_time($now);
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
            <td style="color:#94a3b8;border-bottom:1px solid #1e293b;">زبان و صفحه:</td>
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
            @file_put_contents($rateFile, json_encode($state), LOCK_EX);
        }
    }
}

echo json_encode(['ok' => true, 'notified' => $emailed]);
