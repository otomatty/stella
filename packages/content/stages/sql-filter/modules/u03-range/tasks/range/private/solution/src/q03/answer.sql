SELECT customer_id, order_id
FROM orders
WHERE status = '支払済み'
  AND amount >= 3000;
