UPDATE orders
SET status = 'キャンセル'
WHERE order_id = 102
  AND status = '支払済み'
RETURNING order_id, amount, status;
