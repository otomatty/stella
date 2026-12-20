SELECT order_id, amount
FROM orders
WHERE status = '支払済み'
ORDER BY amount DESC, order_id
LIMIT 2;
