SELECT order_id
FROM orders
WHERE customer_id = 1
  AND status = '支払済み';
