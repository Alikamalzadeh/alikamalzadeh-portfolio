<?php
declare(strict_types=1);

/**
 * Self-Hosted Portfolio Telemetry & Email Notification Configuration
 * Domain: https://alikamalzadeh.ir (DirectAdmin PHP + GitHub Actions Scheduler)
 */
return [
    'site_name' => 'alikamalzadeh.ir',
    'site_url' => 'https://alikamalzadeh.ir',
    'timezone' => 'Asia/Tehran',

    // Destination email(s) for instant contact click alerts & scheduled reports
    'to_email' => 'alikamalzadeh.ir@gmail.com',
    'cc_email' => '', // Optional: set 'alikamalzadeh.sky@gmail.com' if you want a copy there too

    // Must match your domain on DirectAdmin so SPF passes cleanly
    'from_email' => 'noreply@alikamalzadeh.ir',
    'from_name' => 'Ali Kamalzadeh Portfolio NOC',

    // Storage directory for JSONL analytics logs & rate-limit state (protected via .htaccess)
    'data_dir' => __DIR__ . '/data',

    // Security & anti-abuse limits
    'enable_instant_alerts' => true,
    'cooldown_seconds_per_visitor_channel' => 180, // Same visitor + same button within 3 min -> 1 email
    'max_alerts_per_ip_per_hour' => 5,             // Max 5 instant alert emails from one IP per hour
    'max_alerts_per_hour' => 25,                   // Global hourly email safety cap
    'max_events_per_ip_per_hour' => 60,            // Disk/log flood protection per IP per hour
    'max_monthly_log_bytes' => 5242880,            // Hard cap: 5 MB per monthly log file
    'retention_months' => 12,                      // Auto-prune logs older than 12 months

    // Allowed browser origins
    'allowed_origins' => [
        'https://alikamalzadeh.ir',
        'https://www.alikamalzadeh.ir',
    ],
];
