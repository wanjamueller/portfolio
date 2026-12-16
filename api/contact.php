<?php
declare(strict_types=1);

const MAIL_TO = 'me@wanjamueller.com';
const MAIL_FROM = 'portfolio@wanjamueller.com'; // your own domain, never the visitor's

header('Content-Type: application/json; charset=utf-8');

function respond(int $status): never
{
    http_response_code($status);
    echo json_encode(['ok' => $status === 200]);
    exit;
}

// reads one field, removes line breaks and other control characters
function field(array $data, string $key): string
{
    $value = $data[$key] ?? '';
    return is_string($value) ? trim((string) preg_replace('/[\x00-\x1F\x7F]+/', ' ', $value)) : '';
}

// sites that may use this script from another domain
$allowedOrigins = [
    'https://wanjamueller.developerakademie.net',
    'http://localhost:4200',
];
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';

if (in_array($origin, $allowedOrigins, true)) {
    header("Access-Control-Allow-Origin: $origin");
    header('Access-Control-Allow-Headers: Content-Type');
    header('Vary: Origin');
}

// the browser asks for permission first, before it sends the form
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    respond(200);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(405);
}

$data = json_decode((string) file_get_contents('php://input'), true);
if (!is_array($data)) {
    respond(400);
}

// honeypot: people never see this field, only bots fill it in
if (field($data, 'website') !== '') {
    respond(200);
}

$name = field($data, 'name');
$email = field($data, 'email');
$message = field($data, 'help');

// check everything again: anyone can call this file without your form
$valid = preg_match('/^.{3,40}$/u', $name)
    && filter_var($email, FILTER_VALIDATE_EMAIL)
    && preg_match('/^.{10,200}$/u', $message)
    && ($data['privacy'] ?? false) === true;

if (!$valid) {
    respond(422);
}

$sent = mail(
    MAIL_TO,
    'New message from your portfolio',
    chunk_split(base64_encode("Name: $name\nEmail: $email\n\n$message\n")),
    [
        'From' => 'Portfolio <' . MAIL_FROM . '>',
        'Reply-To' => $email, // "Reply" in your inbox answers the visitor
        'MIME-Version' => '1.0',
        'Content-Type' => 'text/plain; charset=utf-8',
        'Content-Transfer-Encoding' => 'base64',
    ],
    '-f' . MAIL_FROM
);

respond($sent ? 200 : 500);