SELECT order_id, amount
FROM orders
WHERE status = '支払済み'
  AND amount >= 3000
ORDER BY order_id;
