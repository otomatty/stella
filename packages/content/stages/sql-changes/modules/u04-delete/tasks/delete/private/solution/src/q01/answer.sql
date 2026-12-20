SELECT order_id, amount, status
FROM orders
WHERE order_id = 102
  AND status = '支払済み';
