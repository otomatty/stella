SELECT order_id, amount
FROM orders
WHERE status = '支払済み'
  AND amount >= 3000
ORDER BY amount DESC, order_id DESC;
