<?php
declare(strict_types=1);

function support_list(array $user, bool $mine = false): array
{
    $lookup = 'SELECT t.id, t.order_id, t.category, t.subject, t.status, t.updated_at, u.name AS customer
        FROM support_tickets t JOIN users u ON u.id = t.user_id';
    $sort = " ORDER BY CASE t.status WHEN 'open' THEN 0 WHEN 'answered' THEN 1 ELSE 2 END, t.updated_at DESC, t.id DESC";
    if ($user['role'] === 'admin' && !$mine) {
        return sql($lookup . $sort)->fetchAll();
    }
    return sql($lookup . ' WHERE t.user_id = ?' . $sort, [$user['id']])->fetchAll();
}

function support_ticket(int $id, array $user, bool $lock = false): array
{
    $ticket = sql('SELECT t.*, u.name AS customer FROM support_tickets t JOIN users u ON u.id = t.user_id WHERE t.id = ?' .
        ($lock ? ' FOR UPDATE' : ''), [$id])->fetch();
    if (!$ticket || ($user['role'] !== 'admin' && (int) $ticket['user_id'] !== (int) $user['id'])) {
        fail('Không tìm thấy yêu cầu hỗ trợ.', 404);
    }
    return $ticket;
}

function support_thread(int $id, array $user): array
{
    $ticket = support_ticket($id, $user);
    $ticket['messages'] = sql('SELECT m.author_type, m.message, m.created_at, u.name AS author
        FROM support_messages m JOIN users u ON u.id = m.author_id WHERE m.ticket_id = ? ORDER BY m.id', [$id])->fetchAll();
    return $ticket;
}

function support_message(int $id, int $authorId, string $authorType, string $message): void
{
    sql('INSERT INTO support_messages (ticket_id, author_id, author_type, message) VALUES (?, ?, ?, ?)',
        [$id, $authorId, $authorType, $message]);
}

function support_create(array $user, array $data): int
{
    if ($user['role'] === 'admin') {
        fail('Tài khoản quản trị không thể gửi yêu cầu hỗ trợ của khách hàng.', 403);
    }
    $subject = text_field($data, 'subject', 'Tiêu đề', 140);
    $category = text_field($data, 'category', 'Chủ đề', 20);
    if (!in_array($category, ['order', 'product', 'account', 'other'], true)) {
        fail('Chủ đề hỗ trợ không hợp lệ.');
    }
    $message = text_field($data, 'message', 'Nội dung', 2500);
    $orderId = null;
    if (($data['order_id'] ?? '') !== '') {
        $orderId = int_field($data['order_id'], 1, 2147483647, 'Mã đơn hàng');
        if (!sql('SELECT id FROM orders WHERE id = ? AND user_id = ?', [$orderId, $user['id']])->fetchColumn()) {
            fail('Đơn hàng này không có trong tài khoản của bạn.', 404);
        }
    }
    $pdo = db();
    $pdo->beginTransaction();
    try {
        sql('INSERT INTO support_tickets (user_id, order_id, category, subject) VALUES (?, ?, ?, ?)',
            [$user['id'], $orderId, $category, $subject]);
        $id = (int) $pdo->lastInsertId();
        support_message($id, (int) $user['id'], 'customer', $message);
        $pdo->commit();
        return $id;
    } catch (Throwable $error) {
        if ($pdo->inTransaction()) {
            $pdo->rollBack();
        }
        throw $error;
    }
}

function support_reply(int $id, array $user, array $data): void
{
    $message = text_field($data, 'message', 'Nội dung', 2500);
    $pdo = db();
    $pdo->beginTransaction();
    try {
        $ticket = support_ticket($id, $user, true);
        if ($ticket['status'] === 'closed') {
            fail('Yêu cầu đã đóng. Hãy mở lại hoặc tạo yêu cầu mới.', 409);
        }
        $authorType = $user['role'] === 'admin' ? 'admin' : 'customer';
        support_message($id, (int) $user['id'], $authorType, $message);
        sql('UPDATE support_tickets SET status = ?, updated_at = NOW() WHERE id = ?',
            [$authorType === 'admin' ? 'answered' : 'open', $id]);
        $pdo->commit();
    } catch (Throwable $error) {
        if ($pdo->inTransaction()) {
            $pdo->rollBack();
        }
        throw $error;
    }
}

function support_change_status(int $id, string $status): void
{
    if (!in_array($status, ['open', 'closed'], true)) {
        fail('Trạng thái yêu cầu không hợp lệ.');
    }
    sql('UPDATE support_tickets SET status = ?, updated_at = NOW() WHERE id = ? AND status <> ?', [$status, $id, $status]);
}