<?php
declare(strict_types=1);

/**
 * Shared mailer & storage helpers for alikamalzadeh.ir self-hosted telemetry.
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
    $pattern = '/bot|crawl|spider|slurp|mediapartners|bingpreview|facebookexternalhit|whatsapp|telegrambot|curl|wget|python|headless|lighthouse|uptime|monitor/i';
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
    if ($host === $siteHost) {
        return 'Internal';
    }
    return $host;
}

function portfolio_channel_label_fa(string $channel): string
{
    $map = [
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
        'cv_print_pdf' => 'کلیک نسخه چاپی / دانلود PDF رزومه',
        'hero_quick_connect' => 'کلیک دکمه ارتباط سریع (Hero)',
    ];
    return $map[$channel] ?? $channel;
}

function portfolio_send_html_email(array $cfg, string $subject, string $htmlBody): bool
{
    $encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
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

function portfolio_append_event(string $dataDir, array $event): void
{
    portfolio_ensure_data_dir($dataDir);
    $month = gmdate('Y-m');
    $file = $dataDir . '/events-' . $month . '.jsonl';
    $line = json_encode($event, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) . "\n";
    @file_put_contents($file, $line, FILE_APPEND | LOCK_EX);
}

function portfolio_tehran_time(int $timestamp): string
{
    try {
        $dt = new DateTimeImmutable('@' . $timestamp);
        $tz = new DateTimeZone('Asia/Tehran');
        return $dt->setTimezone($tz)->format('Y-m-d H:i:s') . ' IRST';
    } catch (Throwable $e) {
        return gmdate('Y-m-d H:i:s', $timestamp) . ' UTC';
    }
}
