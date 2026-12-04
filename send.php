<?php
/**
 * Receives the booking form (JSON POST) and forwards it to Telegram and/or email.
 * Settings live in config.php.
 */

header('Content-Type: application/json; charset=utf-8');

function respond(int $code, array $body): void {
    http_response_code($code);
    echo json_encode($body, JSON_UNESCAPED_UNICODE);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(405, ['ok' => false, 'error' => 'Method not allowed']);
}

$cfg = require __DIR__ . '/config.php';

$raw  = file_get_contents('php://input');
$data = json_decode($raw, true);
if (!is_array($data)) $data = $_POST; // fallback for regular form posts

// Honeypot: bots fill hidden fields — pretend success, send nothing.
if (!empty($data['website'])) {
    respond(200, ['ok' => true]);
}

$clean = function ($key, $max = 200) use ($data) {
    $v = isset($data[$key]) ? trim((string)$data[$key]) : '';
    $v = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F]/u', '', $v);
    return mb_substr($v, 0, $max);
};

$f = [
    'name'     => $clean('name', 100),
    'email'    => $clean('email', 150),
    'phone'    => $clean('phone', 40),
    'checkin'  => $clean('checkin', 10),
    'checkout' => $clean('checkout', 10),
    'guests'   => $clean('guests', 3),
    'message'  => $clean('message', 2000),
    'lang'     => $clean('lang', 2),
];

// ---- Validation ----
foreach (['name', 'email', 'phone', 'checkin', 'checkout'] as $req) {
    if ($f[$req] === '') respond(422, ['ok' => false, 'error' => "Missing field: $req"]);
}
if (!filter_var($f['email'], FILTER_VALIDATE_EMAIL)) {
    respond(422, ['ok' => false, 'error' => 'Invalid email']);
}
$dateRe = '/^\d{4}-\d{2}-\d{2}$/';
if (!preg_match($dateRe, $f['checkin']) || !preg_match($dateRe, $f['checkout']) || $f['checkout'] <= $f['checkin']) {
    respond(422, ['ok' => false, 'error' => 'Invalid dates']);
}

$nights = (int) round((strtotime($f['checkout']) - strtotime($f['checkin'])) / 86400);

// ---- Telegram ----
function send_telegram(array $cfg, array $f, int $nights): bool {
    if (empty($cfg['telegram_token']) || empty($cfg['telegram_chat_id'])) return false;
    $e = fn($s) => htmlspecialchars($s, ENT_QUOTES | ENT_HTML5, 'UTF-8');

    $phoneDigits = preg_replace('/\D+/', '', $f['phone']);
    $text  = "🏝 <b>New booking request</b> — {$e($cfg['site_name'])}\n\n";
    $text .= "👤 <b>{$e($f['name'])}</b>\n";
    $text .= "✉️ {$e($f['email'])}\n";
    $text .= "📞 {$e($f['phone'])}" . ($phoneDigits ? " (<a href=\"https://wa.me/$phoneDigits\">WhatsApp</a>)" : '') . "\n\n";
    $text .= "📅 {$e($f['checkin'])} → {$e($f['checkout'])} ($nights nights)\n";
    $text .= "👥 Guests: {$e($f['guests'])}\n";
    $text .= "🌐 Language: " . strtoupper($e($f['lang'])) . "\n";
    if ($f['message'] !== '') $text .= "\n💬 {$e($f['message'])}";

    $url  = "https://api.telegram.org/bot{$cfg['telegram_token']}/sendMessage";
    $post = http_build_query([
        'chat_id' => $cfg['telegram_chat_id'],
        'text' => $text,
        'parse_mode' => 'HTML',
        'disable_web_page_preview' => 'true',
    ]);

    if (function_exists('curl_init')) {
        $ch = curl_init($url);
        curl_setopt_array($ch, [
            CURLOPT_POST => true,
            CURLOPT_POSTFIELDS => $post,
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_TIMEOUT => 10,
        ]);
        $res  = curl_exec($ch);
        $code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);
    } else {
        $ctx = stream_context_create(['http' => [
            'method' => 'POST',
            'header' => 'Content-Type: application/x-www-form-urlencoded',
            'content' => $post,
            'timeout' => 10,
        ]]);
        $res  = @file_get_contents($url, false, $ctx);
        $code = $res === false ? 0 : 200;
    }
    $json = json_decode((string)$res, true);
    return $code === 200 && !empty($json['ok']);
}

// ---- Email ----
function send_email(array $cfg, array $f, int $nights): bool {
    if (empty($cfg['mail_to'])) return false;
    $subject = "New booking request: {$f['name']} ({$f['checkin']} – {$f['checkout']})";
    $body  = "New booking request — {$cfg['site_name']}\n\n";
    $body .= "Name:      {$f['name']}\n";
    $body .= "Email:     {$f['email']}\n";
    $body .= "Phone:     {$f['phone']}\n";
    $body .= "Check-in:  {$f['checkin']}\n";
    $body .= "Check-out: {$f['checkout']} ($nights nights)\n";
    $body .= "Guests:    {$f['guests']}\n";
    $body .= "Language:  " . strtoupper($f['lang']) . "\n\n";
    $body .= "Message:\n" . ($f['message'] !== '' ? $f['message'] : '—') . "\n";

    $headers = [
        'From: ' . $cfg['site_name'] . ' <' . $cfg['mail_from'] . '>',
        'Reply-To: ' . $f['email'],
        'Content-Type: text/plain; charset=UTF-8',
        'MIME-Version: 1.0',
    ];
    $encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
    return @mail($cfg['mail_to'], $encodedSubject, $body, implode("\r\n", $headers));
}

$mode = $cfg['mode'] ?? 'telegram';
$sent = false;
if ($mode === 'telegram' || $mode === 'both') $sent = send_telegram($cfg, $f, $nights) || $sent;
if ($mode === 'email'    || $mode === 'both') $sent = send_email($cfg, $f, $nights) || $sent;

if (!$sent) {
    error_log('Booking form: delivery failed (mode=' . $mode . ')');
    respond(500, ['ok' => false, 'error' => 'Delivery failed']);
}
respond(200, ['ok' => true]);
