SELECT customer_id, order_id, amount
FROM orders
WHERE status = '支払済み'
  AND amount >= 3000
  AND amount <= 5000;
