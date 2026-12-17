<?php
declare(strict_types=1);

date_default_timezone_set('Asia/Ho_Chi_Minh');
header('Content-Type: application/json; charset=UTF-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

ini_set('session.use_strict_mode', '1');
session_name('NOVA_TECH_SESSION');
session_set_cookie_params([
    'httponly' => true,
    'secure' => !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off',
    'samesite' => 'Lax',
]);
session_start();
$_SESSION['csrf'] ??= bin2hex(random_bytes(32));

final class ApiError extends RuntimeException {}

function respond(array $data, int $code = 200): void
{
    http_response_code($code);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE | JSON_THROW_ON_ERROR);
    exit;
}

function fail(string $message, int $code = 422): void
{
    throw new ApiError($message, $code);
}

function db(): PDO
{
    static $pdo;
    if (!$pdo) {
        $config = require __DIR__ . '/config.php';
        $dsn = sprintf('mysql:host=%s;port=%d;dbname=%s;charset=utf8mb4', $config['host'], $config['port'], $config['database']);
        $pdo = new PDO($dsn, $config['username'], $config['password'], [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
        ]);
        $pdo->exec("SET time_zone = '+07:00'");
    }
    return $pdo;
}

function sql(string $statement, array $params = []): PDOStatement
{
    $result = db()->prepare($statement);
    $result->execute($params);
    return $result;
}

function current_user(): ?array
{
    if (!isset($_SESSION['user_id'])) {
        return null;
    }
    $user = sql('SELECT id, name, email, role FROM users WHERE id = ?', [$_SESSION['user_id']])->fetch();
    return $user ?: null;
}

function require_user(bool $admin = false): array
{
    $user = current_user();
    if (!$user) {
        fail('Bạn cần đăng nhập để tiếp tục.', 401);
    }
    if ($admin && $user['role'] !== 'admin') {
        fail('Tài khoản này chưa có quyền quản trị.', 403);
    }
    return $user;
}

function require_customer(): array
{
    $user = require_user();
    if ($user['role'] === 'admin') {
        fail('Tài khoản quản trị không thể thực hiện chức năng dành cho khách hàng.', 403);
    }
    return $user;
}

function body(): array
{
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        fail('Phương thức không hợp lệ.', 405);
    }
    if (!hash_equals($_SESSION['csrf'], $_SERVER['HTTP_X_CSRF_TOKEN'] ?? '')) {
        fail('Phiên làm việc đã thay đổi. Hãy tải lại trang.', 403);
    }
    $raw = file_get_contents('php://input', false, null, 0, 32769);
    if ($raw === false || strlen($raw) > 32768) {
        fail('Dữ liệu gửi lên quá lớn.', 413);
    }
    $data = json_decode($raw, true);
    if (!is_array($data)) {
        fail('Dữ liệu gửi lên không hợp lệ.', 400);
    }
    return $data;
}

function text_field(array $data, string $key, string $label, int $max, bool $optional = false): string
{
    $value = $data[$key] ?? '';
    if (!is_string($value)) {
        fail($label . ' không hợp lệ.');
    }
    $value = trim($value);
    if ((!$optional && $value === '') || mb_strlen($value, 'UTF-8') > $max) {
        fail($label . ' không hợp lệ hoặc quá dài.');
    }
    return $value;
}

function int_field($value, int $min, int $max, string $label): int
{
    $number = filter_var($value, FILTER_VALIDATE_INT, ['options' => ['min_range' => $min, 'max_range' => $max]]);
    if ($number === false || is_bool($value)) {
        fail($label . ' không hợp lệ.');
    }
    return $number;
}

function duplicate_key(PDOException $error): bool
{
    return (int) ($error->errorInfo[1] ?? 0) === 1062;
}