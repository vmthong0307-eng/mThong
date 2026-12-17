<?php
declare(strict_types=1);

require __DIR__ . '/app/bootstrap.php';
require __DIR__ . '/app/shop.php';
require __DIR__ . '/app/products.php';
require __DIR__ . '/app/support.php';

try {
    $action = $_GET['action'] ?? 'session';
    $method = $_SERVER['REQUEST_METHOD'];
    if ($method === 'GET') {
        switch ($action) {
            case 'session':
                respond(['user' => current_user(), 'csrf' => $_SESSION['csrf']]);
                break;
            case 'products':
                respond(['products' => catalog()]);
                break;
            case 'product':
                respond(['product' => product_detail(int_field($_GET['id'] ?? null, 1, 2147483647, 'Mã sản phẩm'))]);
                break;
            case 'admin-product':
                require_user(true);
                respond(['product' => product_detail(int_field($_GET['id'] ?? null, 1, 2147483647, 'Mã sản phẩm'), true)]);
                break;
            case 'support-list':
                respond(['tickets' => support_list(require_user(), ($_GET['mine'] ?? '') === '1')]);
                break;
            case 'support-detail':
                $user = require_user();
                respond(['ticket' => support_thread(int_field($_GET['id'] ?? null, 1, 2147483647, 'Mã yêu cầu'), $user)]);
                break;
            case 'delivery':
                $user = require_customer();
                $delivery = sql('SELECT phone, address FROM orders WHERE user_id = ? ORDER BY id DESC LIMIT 1', [$user['id']])->fetch();
                respond(['delivery' => $delivery ?: null]);
                break;
            case 'my-orders':
                $user = require_customer();
                respond(['orders' => sql('SELECT id, recipient, phone, total, status, created_at FROM orders WHERE user_id = ? ORDER BY id DESC', [$user['id']])->fetchAll()]);
                break;
            case 'order':
                $user = require_user();
                respond(['order' => order_detail(int_field($_GET['id'] ?? null, 1, 2147483647, 'Mã đơn'), $user)]);
                break;
            case 'admin':
                require_user(true);
                respond([
                    'products' => catalog(true),
                    'orders' => sql('SELECT id, recipient, phone, total, status, created_at FROM orders ORDER BY id DESC LIMIT 5')->fetchAll(),
                    'customers' => sql("SELECT id, name, email, created_at FROM users WHERE role = 'customer' ORDER BY id DESC")->fetchAll(),
                    'report' => admin_report((string) ($_GET['period'] ?? 'current')),
                ]);
                break;
            case 'admin-orders':
                require_user(true);
                respond(admin_orders_query($_GET));
                break;
        }
        fail('Không tìm thấy chức năng.', 404);
    }
    $data = body();
    switch ($action) {
        case 'register':
        case 'login':
            $email = strtolower(text_field($data, 'email', 'Email', 190));
            if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
                fail('Email không hợp lệ.');
            }
            $password = $data['password'] ?? null;
            if (!is_string($password) || strlen($password) < 8 || strlen($password) > 72 || strpos($password, "\0") !== false) {
                fail('Mật khẩu cần từ 8 đến 72 byte.');
            }
            if ($action === 'register') {
                if (($data['password_confirm'] ?? null) !== $password) {
                    fail('Mật khẩu xác nhận không khớp.');
                }
                $name = text_field($data, 'name', 'Họ tên', 100);
                try {
                    sql('INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)', [$name, $email, password_hash($password, PASSWORD_DEFAULT)]);
                } catch (PDOException $error) {
                    if (duplicate_key($error)) {
                        fail('Email này đã được đăng ký.', 409);
                    }
                    throw $error;
                }
                $id = (int) db()->lastInsertId();
            } else {
                $user = sql('SELECT id, password_hash FROM users WHERE email = ?', [$email])->fetch();
                $hash = $user['password_hash'] ?? '$2y$10$OJChfC/8Ve1gZ3RjYctB/uACyT/L6MvghMD3FVEUJdZg64C2/XUFu';
                if (!password_verify($password, $hash) || !$user) {
                    fail('Email hoặc mật khẩu không đúng.', 401);
                }
                $id = (int) $user['id'];
            }
            session_regenerate_id(true);
            $_SESSION['user_id'] = $id;
            $_SESSION['csrf'] = bin2hex(random_bytes(32));
            respond(['user' => current_user(), 'csrf' => $_SESSION['csrf']]);
            break;
        case 'logout':
            $_SESSION = [];
            session_regenerate_id(true);
            $_SESSION['csrf'] = bin2hex(random_bytes(32));
            respond(['user' => null, 'csrf' => $_SESSION['csrf']]);
            break;
        case 'support-create':
            $user = require_customer();
            respond(['id' => support_create($user, $data)], 201);
            break;
        case 'support-reply':
            $user = require_user();
            support_reply(int_field($data['id'] ?? null, 1, 2147483647, 'Mã yêu cầu'), $user, $data);
            respond(['ok' => true]);
            break;
        case 'support-status':
            $user = require_user(true);
            $id = int_field($data['id'] ?? null, 1, 2147483647, 'Mã yêu cầu');
            support_ticket($id, $user);
            support_change_status($id, text_field($data, 'status', 'Trạng thái', 20));
            respond(['ok' => true]);
            break;
        case 'checkout':
            $user = require_customer();
            respond(['order' => place_order((int) $user['id'], $data)], 201);
            break;
        case 'cancel-order':
            $user = require_customer();
            cancel_customer_order(int_field($data['id'] ?? null, 1, 2147483647, 'Mã đơn'), (int) $user['id']);
            respond(['ok' => true]);
            break;
        case 'update-order-address':
            $user = require_customer();
            update_customer_order_address(int_field($data['id'] ?? null, 1, 2147483647, 'Mã đơn'), (int) $user['id'], $data);
            respond(['ok' => true]);
            break;
        case 'save-product':
            require_user(true);
            respond(['ok' => true, 'id' => save_product($data)]);
            break;
        case 'archive-product':
            require_user(true);
            sql('UPDATE products SET active = 0 WHERE id = ?', [int_field($data['id'] ?? null, 1, 2147483647, 'Mã sản phẩm')]);
            respond(['ok' => true]);
            break;
        case 'delete-product':
            require_user(true);
            delete_product(int_field($data['id'] ?? null, 1, 2147483647, 'Mã sản phẩm'));
            respond(['ok' => true]);
            break;
        case 'order-status':
            require_user(true);
            change_order(int_field($data['id'] ?? null, 1, 2147483647, 'Mã đơn'), text_field($data, 'status', 'Trạng thái', 20));
            respond(['ok' => true]);
            break;
    }
    fail('Không tìm thấy chức năng.', 404);
} catch (ApiError $error) {
    respond(['error' => $error->getMessage()], $error->getCode());
} catch (Throwable $error) {
    error_log('[Code lỏ tranh tày] ' . $error->getMessage());
    if ($error instanceof PDOException
        && (int) ($error->errorInfo[1] ?? 0) === 1054
        && in_array($action, ['product', 'admin-product', 'save-product'], true)
        && preg_match("/Unknown column '(?:description|specifications)'/i", $error->getMessage())) {
        respond(['error' => 'Cơ sở dữ liệu cần nâng cấp. Nhập database/nang_cap_chi_tiet_san_pham.sql trong phpMyAdmin.'], 503);
    }
    respond(['error' => 'Máy chủ chưa xử lý được yêu cầu. Kiểm tra cấu hình PHP và MySQL.'], 500);
}