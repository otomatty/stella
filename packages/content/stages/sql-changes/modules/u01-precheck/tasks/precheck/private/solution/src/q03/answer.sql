SELECT order_id, amount, ordered_on
FROM orders
WHERE customer_id = 1
  AND status = '支払済み'
ORDER BY order_id;
