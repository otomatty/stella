SELECT COUNT(*) AS n
FROM orders
WHERE order_id = 102
  AND customer_id = 1
  AND status = '支払済み';
