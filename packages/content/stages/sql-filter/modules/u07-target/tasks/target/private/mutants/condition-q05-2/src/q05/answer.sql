SELECT order_id, amount, status
FROM orders
WHERE status = '支払済み'
  AND amount >= 3000;
