<?php
declare(strict_types=1);

const ORDER_STATUSES = ['pending', 'confirmed', 'shipping', 'completed', 'cancelled'];
const NEXT_STATUS = [
    'pending' => ['confirmed', 'cancelled'],
    'confirmed' => ['shipping', 'cancelled'],
    'shipping' => ['completed', 'cancelled'],
    'completed' => [],
    'cancelled' => [],
];

function place_order(int $userId, array $data): array
{
    $requestKey = text_field($data, 'request_key', 'Mã giao dịch', 36);
    if (!preg_match('/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/D', $requestKey)) {
        fail('Mã giao dịch không hợp lệ.');
    }
    $recipient = text_field($data, 'recipient', 'Tên người nhận', 100);
    $phone = text_field($data, 'phone', 'Số điện thoại', 24);
    if (!preg_match('/^\+?(?:[\s().-]*\d){8,15}$/D', $phone)) {
        fail('Số điện thoại không hợp lệ.');
    }
    $address = text_field($data, 'address', 'Địa chỉ', 255);
    $items = $data['items'] ?? null;
    if (!is_array($items) || count($items) < 1 || count($items) > 50) {
        fail('Giỏ hàng phải có từ 1 đến 50 sản phẩm khác nhau.');
    }
    $cart = [];
    foreach ($items as $row) {
        if (!is_array($row)) {
            fail('Sản phẩm trong giỏ không hợp lệ.');
        }
        $id = int_field($row['id'] ?? null, 1, 2147483647, 'Mã sản phẩm');
        if (isset($cart[$id])) {
            fail('Sản phẩm bị trùng trong giỏ.');
        }
        $cart[$id] = int_field($row['quantity'] ?? null, 1, 999, 'Số lượng');
    }
    ksort($cart, SORT_NUMERIC);
    $pdo = db();
    $pdo->beginTransaction();
    try {
        // Lock one customer row so concurrent retries share a single order.
        sql('SELECT id FROM users WHERE id = ? FOR UPDATE', [$userId]);
        $existing = sql('SELECT id, total FROM orders WHERE user_id = ? AND request_key = ?', [$userId, $requestKey])->fetch();
        if ($existing) {
            $pdo->commit();
            return $existing;
        }
        $subtotal = 0;
        $lines = [];
        foreach ($cart as $id => $quantity) {
            $product = sql('SELECT id, name, price, stock, active FROM products WHERE id = ? FOR UPDATE', [$id])->fetch();
            if (!$product || !$product['active'] || (int) $product['stock'] < $quantity) {
                fail(($product ? $product['name'] : 'Một sản phẩm') . ' đã ngừng bán hoặc không còn đủ hàng.', 409);
            }
            $subtotal += (int) $product['price'] * $quantity;
            $lines[] = [$id, $product['name'], $product['price'], $quantity];
        }
        $shipping = $subtotal >= 1000000 ? 0 : 30000;
        $total = $subtotal + $shipping;
        sql('INSERT INTO orders (user_id, request_key, recipient, phone, address, subtotal, shipping, total) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
            [$userId, $requestKey, $recipient, $phone, $address, $subtotal, $shipping, $total]);
        $orderId = (int) $pdo->lastInsertId();
        foreach ($lines as [$id, $name, $price, $quantity]) {
            sql('INSERT INTO order_items (order_id, product_id, product_name, unit_price, quantity) VALUES (?, ?, ?, ?, ?)',
                [$orderId, $id, $name, $price, $quantity]);
            sql('UPDATE products SET stock = stock - ? WHERE id = ?', [$quantity, $id]);
        }
        $pdo->commit();
        return ['id' => $orderId, 'total' => $total];
    } catch (Throwable $error) {
        if ($pdo->inTransaction()) {
            $pdo->rollBack();
        }
        throw $error;
    }
}

function order_detail(int $id, array $user): array
{
    $order = sql('SELECT id, user_id, recipient, phone, address, subtotal, shipping, total, status, created_at FROM orders WHERE id = ?', [$id])->fetch();
    if (!$order || ($user['role'] !== 'admin' && (int) $order['user_id'] !== (int) $user['id'])) {
        fail('Không tìm thấy đơn hàng.', 404);
    }
    $order['items'] = sql('SELECT product_name, unit_price, quantity FROM order_items WHERE order_id = ? ORDER BY product_id', [$id])->fetchAll();
    return $order;
}

function change_order(int $id, string $status): void
{
    $pdo = db();
    $pdo->beginTransaction();
    try {
        $current = sql('SELECT status FROM orders WHERE id = ? FOR UPDATE', [$id])->fetchColumn();
        if ($current === false) {
            fail('Không tìm thấy đơn hàng.', 404);
        }
        if ($current !== $status) {
            if (!in_array($status, NEXT_STATUS[$current], true)) {
                fail('Không thể chuyển đơn sang trạng thái đã chọn.', 409);
            }
            if ($status === 'cancelled') {
                foreach (sql('SELECT product_id, quantity FROM order_items WHERE order_id = ? ORDER BY product_id', [$id])->fetchAll() as $item) {
                    sql('UPDATE products SET stock = stock + ? WHERE id = ?', [$item['quantity'], $item['product_id']]);
                }
            }
            sql("UPDATE orders SET status = ?, completed_at = CASE WHEN ? = 'completed' THEN NOW() ELSE NULL END WHERE id = ?", [$status, $status, $id]);
        }
        $pdo->commit();
    } catch (Throwable $error) {
        if ($pdo->inTransaction()) {
            $pdo->rollBack();
        }
        throw $error;
    }
}

function cancel_customer_order(int $id, int $userId): void
{
    $pdo = db();
    $pdo->beginTransaction();
    try {
        $order = sql('SELECT user_id, status FROM orders WHERE id = ? FOR UPDATE', [$id])->fetch();
        if (!$order || (int) $order['user_id'] !== $userId) {
            fail('Không tìm thấy đơn hàng.', 404);
        }
        if ($order['status'] !== 'pending') {
            fail('Chỉ có thể hủy đơn khi đơn đang ở trạng thái Chờ xác nhận.', 409);
        }
        foreach (sql('SELECT product_id, quantity FROM order_items WHERE order_id = ? ORDER BY product_id', [$id])->fetchAll() as $item) {
            sql('UPDATE products SET stock = stock + ? WHERE id = ?', [$item['quantity'], $item['product_id']]);
        }
        sql("UPDATE orders SET status = 'cancelled', completed_at = NULL WHERE id = ?", [$id]);
        $pdo->commit();
    } catch (Throwable $error) {
        if ($pdo->inTransaction()) {
            $pdo->rollBack();
        }
        throw $error;
    }
}

function update_customer_order_address(int $id, int $userId, array $data): void
{
    $recipient = text_field($data, 'recipient', 'Tên người nhận', 100);
    $phone = text_field($data, 'phone', 'Số điện thoại', 24);
    if (!preg_match('/^\+?(?:[\s().-]*\d){8,15}$/D', $phone)) {
        fail('Số điện thoại không hợp lệ.');
    }
    $address = text_field($data, 'address', 'Địa chỉ giao hàng', 255);
    if (mb_strlen($address, 'UTF-8') < 5) {
        fail('Địa chỉ giao hàng quá ngắn, vui lòng nhập đầy đủ hơn.');
    }

    $pdo = db();
    $pdo->beginTransaction();
    try {
        $order = sql('SELECT user_id, status FROM orders WHERE id = ? FOR UPDATE', [$id])->fetch();
        if (!$order || (int) $order['user_id'] !== $userId) {
            fail('Không tìm thấy đơn hàng.', 404);
        }
        if ($order['status'] !== 'pending') {
            fail('Chỉ được thay đổi địa chỉ khi đơn đang ở trạng thái Chờ xác nhận.', 409);
        }
        sql('UPDATE orders SET recipient = ?, phone = ?, address = ? WHERE id = ?', [$recipient, $phone, $address, $id]);
        $pdo->commit();
    } catch (Throwable $error) {
        if ($pdo->inTransaction()) {
            $pdo->rollBack();
        }
        throw $error;
    }
}

function admin_orders_query(array $query): array
{
    $page = int_field($query['page'] ?? 1, 1, 1000000, 'Trang');
    $limit = int_field($query['limit'] ?? 10, 5, 50, 'Số đơn mỗi trang');
    $status = trim((string) ($query['status'] ?? ''));
    if ($status !== '' && !in_array($status, ORDER_STATUSES, true)) {
        fail('Trạng thái lọc không hợp lệ.');
    }
    $search = trim((string) ($query['q'] ?? ''));
    $from = trim((string) ($query['from'] ?? ''));
    $to = trim((string) ($query['to'] ?? ''));
    $sort = trim((string) ($query['sort'] ?? 'newest'));

    $where = [];
    $params = [];

    if ($status !== '') {
        $where[] = 'status = ?';
        $params[] = $status;
    }
    if ($search !== '') {
        $like = '%' . $search . '%';
        $digits = preg_replace('/\D+/', '', $search);
        if ($digits !== '' && ctype_digit($digits) && (int) $digits > 0 && (int) $digits <= 2147483647) {
            $where[] = '(id = ? OR recipient LIKE ? OR phone LIKE ?)';
            $params[] = (int) $digits;
            $params[] = $like;
            $params[] = $like;
        } else {
            $where[] = '(recipient LIKE ? OR phone LIKE ?)';
            $params[] = $like;
            $params[] = $like;
        }
    }
    if ($from !== '') {
        if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $from)) {
            fail('Ngày bắt đầu không hợp lệ.');
        }
        $where[] = 'created_at >= ?';
        $params[] = $from . ' 00:00:00';
    }
    if ($to !== '') {
        if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $to)) {
            fail('Ngày kết thúc không hợp lệ.');
        }
        $where[] = 'created_at <= ?';
        $params[] = $to . ' 23:59:59';
    }

    $orderBy = match ($sort) {
        'oldest' => 'created_at ASC, id ASC',
        'total_desc' => 'total DESC, id DESC',
        'total_asc' => 'total ASC, id DESC',
        default => 'created_at DESC, id DESC',
    };

    $whereSql = $where ? ' WHERE ' . implode(' AND ', $where) : '';
    $total = (int) sql('SELECT COUNT(*) FROM orders' . $whereSql, $params)->fetchColumn();
    $pages = max(1, (int) ceil($total / $limit));
    if ($page > $pages) {
        $page = $pages;
    }
    $offset = ($page - 1) * $limit;

    $rows = sql(
        'SELECT id, recipient, phone, total, status, created_at FROM orders' . $whereSql . ' ORDER BY ' . $orderBy . " LIMIT $limit OFFSET $offset",
        $params
    )->fetchAll();

    $rawCounts = sql('SELECT status, COUNT(*) FROM orders GROUP BY status')->fetchAll(PDO::FETCH_KEY_PAIR);
    $counts = ['all' => 0];
    foreach (ORDER_STATUSES as $st) {
        $counts[$st] = (int) ($rawCounts[$st] ?? 0);
        $counts['all'] += $counts[$st];
    }

    return [
        'orders' => $rows,
        'total' => $total,
        'page' => $page,
        'limit' => $limit,
        'pages' => $pages,
        'counts' => $counts,
    ];
}

function admin_report(string $period): array
{
    if (!in_array($period, ['current', 'previous'], true)) {
        fail('Kỳ báo cáo không hợp lệ.');
    }
    $today = new DateTimeImmutable('today');
    $end = $period === 'previous' ? $today->modify('-6 days') : $today->modify('+1 day');
    $start = $end->modify('-7 days');
    $range = [$start->format('Y-m-d'), $end->format('Y-m-d')];
    $daily = sql('SELECT DATE(completed_at) AS day, SUM(total) AS sales FROM orders WHERE completed_at >= ? AND completed_at < ? GROUP BY DATE(completed_at)', $range)->fetchAll(PDO::FETCH_KEY_PAIR);
    $sales = [];
    $labels = [];
    for ($day = $start; $day < $end; $day = $day->modify('+1 day')) {
        $labels[] = $day->format('d/m');
        $sales[] = (int) ($daily[$day->format('Y-m-d')] ?? 0);
    }
    return [
        'sales' => $sales,
        'labels' => $labels,
        'orders' => (int) sql('SELECT COUNT(*) FROM orders WHERE created_at >= ? AND created_at < ?', $range)->fetchColumn(),
        'customers' => (int) sql("SELECT COUNT(*) FROM users WHERE role = 'customer' AND created_at >= ? AND created_at < ?", $range)->fetchColumn(),
    ];
}