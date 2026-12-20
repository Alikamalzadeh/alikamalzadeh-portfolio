<?php
declare(strict_types=1);

/**
 * Shared mailer, validation, security & storage helpers for alikamalzadeh.ir telemetry.
 */

function portfolio_load_config(): array
{
    return require __DIR__ . '/config.php';
}

function portfolio_ensure_data_dir(string $dir): void
{
    if (!is_dir($dir)) {
        @mkdir($dir, 0750, true);
    }
}

function portfolio_is_bot(string $ua): bool
{
    if ($ua === '') {
        return true;
    }
    $pattern = '/bot|crawl|spider|slurp|mediapartners|bingpreview|facebookexternalhit|whatsapp|telegrambot|curl|wget|python|headless|lighthouse|uptime|monitor|scanner|nikto|sqlmap/i';
    return (bool) preg_match($pattern, $ua);
}

function portfolio_detect_device(string $ua): string
{
    if (preg_match('/tablet|ipad|playbook|silk/i', $ua)) {
        return 'Tablet';
    }
    if (preg_match('/mobile|android|iphone|ipod|blackberry|opera mini|iemobile/i', $ua)) {
        return 'Mobile';
    }
    return 'Desktop';
}

function portfolio_client_ip(): string
{
    $candidates = [
        $_SERVER['HTTP_CF_CONNECTING_IP'] ?? '',
        $_SERVER['HTTP_AR_REAL_IP'] ?? '',
        $_SERVER['HTTP_X_FORWARDED_FOR'] ?? '',
        $_SERVER['REMOTE_ADDR'] ?? '',
    ];
    foreach ($candidates as $raw) {
        if ($raw !== '') {
            $first = trim(explode(',', $raw)[0]);
            if (filter_var($first, FILTER_VALIDATE_IP)) {
                return $first;
            }
        }
    }
    return '0.0.0.0';
}

function portfolio_parse_referrer_host(string $ref, string $siteHost): string
{
    $ref = trim($ref);
    if ($ref === '') {
        return 'Direct';
    }
    $host = parse_url($ref, PHP_URL_HOST);
    if (!is_string($host) || $host === '') {
        return 'Direct';
    }
    $host = strtolower(preg_replace('/^www\./i', '', $host));
    $host = substr(preg_replace('/[^a-z0-9.\-]/', '', $host), 0, 100);
    if ($host === '' || $host === $siteHost) {
        return 'Direct';
    }
    return $host;
}

function portfolio_allowed_channels(): array
{
    return [
        'email_primary_copy' => 'کپی ایمیل اصلی (alikamalzadeh.ir@gmail.com)',
        'email_primary_mailto' => 'کلیک ارسال ایمیل اصلی (mailto)',
        'email_secondary_copy' => 'کپی ایمیل دوم (alikamalzadeh.sky@gmail.com)',
        'email_secondary_mailto' => 'کلیک ارسال ایمیل دوم (mailto)',
        'phone_copy' => 'کپی شماره تماس (+98 915 627 7919)',
        'phone_call' => 'کلیک تماس مستقیم تلفنی',
        'social_linkedin' => 'کلیک پروفایل لینکدین (LinkedIn)',
        'social_github' => 'کلیک پروفایل گیت‌هاب (GitHub)',
        'social_telegram' => 'کلیک تلگرام (@Alikamalzadeh75)',
        'social_whatsapp' => 'کلیک واتساپ (WhatsApp)',
        'messenger_eitaa_copy' => 'کپی شماره برای ایتا (Eitaa)',
        'messenger_eitaa_web' => 'باز کردن نسخه وب ایتا (Eitaa)',
        'messenger_bale_copy' => 'کپی شماره برای بله (Bale)',
        'messenger_bale_web' => 'باز کردن نسخه وب بله (Bale)',
        'messenger_rubika_copy' => 'کپی شماره برای روبیکا (Rubika)',
        'messenger_rubika_web' => 'باز کردن نسخه وب روبیکا (Rubika)',
        'cv_download_fa' => 'دانلود رزومه رسمی PDF (فارسی)',
        'cv_download_en' => 'دانلود رزومه رسمی PDF (انگلیسی ATS)',
        'cv_print_pdf' => 'کلیک نسخه چاپی / دانلود PDF رزومه',
        'hero_quick_connect' => 'کلیک دکمه ارتباط سریع (Hero)',
    ];
}

function portfolio_channel_label_fa(string $channel): string
{
    $map = portfolio_allowed_channels();
    return $map[$channel] ?? $channel;
}

function portfolio_send_html_email(array $cfg, string $subject, string $htmlBody): bool
{
    // Strip any CR/LF characters to prevent SMTP header injection
    $cleanSubject = str_replace(["\r", "\n"], ' ', $subject);
    $encodedSubject = '=?UTF-8?B?' . base64_encode($cleanSubject) . '?=';
    $fromName = '=?UTF-8?B?' . base64_encode($cfg['from_name']) . '?=';

    $headers = [
        'MIME-Version: 1.0',
        'Content-Type: text/html; charset=UTF-8',
        'Content-Transfer-Encoding: base64',
        'From: ' . $fromName . ' <' . $cfg['from_email'] . '>',
        'Reply-To: ' . $cfg['to_email'],
        'X-Mailer: AliKamalzadeh-Portfolio-NOC/2027',
    ];

    if (!empty($cfg['cc_email'])) {
        $headers[] = 'Cc: ' . $cfg['cc_email'];
    }

    $body = chunk_split(base64_encode($htmlBody));
    return @mail($cfg['to_email'], $encodedSubject, $body, implode("\r\n", $headers));
}

function portfolio_append_event(array $cfg, array $event): bool
{
    $dataDir = $cfg['data_dir'];
    portfolio_ensure_data_dir($dataDir);
    $month = gmdate('Y-m');
    $file = $dataDir . '/events-' . $month . '.jsonl';

    // Hard disk safety cap per monthly file
    $maxBytes = (int) ($cfg['max_monthly_log_bytes'] ?? 5242880);
    if (is_file($file) && @filesize($file) >= $maxBytes) {
        return false;
    }

    $line = json_encode($event, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) . "\n";
    $ok = @file_put_contents($file, $line, FILE_APPEND | LOCK_EX) !== false;

    // Occasionally prune log files older than retention_months
    if ($ok && random_int(1, 50) === 1) {
        portfolio_prune_old_logs($dataDir, (int) ($cfg['retention_months'] ?? 12));
    }

    return $ok;
}

function portfolio_prune_old_logs(string $dataDir, int $retentionMonths): void
{
    $cutoff = gmdate('Y-m', strtotime("-{$retentionMonths} months"));
    $files = glob($dataDir . '/events-*.jsonl') ?: [];
    foreach ($files as $file) {
        if (preg_match('/events-(\d{4}-\d{2})\.jsonl$/', $file, $m)) {
            if ($m[1] < $cutoff) {
                @unlink($file);
            }
        }
    }
}

function portfolio_tehran_time(int $timestamp, string $format = 'Y-m-d H:i:s'): string
{
    try {
        $dt = new DateTimeImmutable('@' . $timestamp);
        $tz = new DateTimeZone('Asia/Tehran');
        return $dt->setTimezone($tz)->format($format);
    } catch (Throwable $e) {
        return gmdate($format, $timestamp);
    }
}
