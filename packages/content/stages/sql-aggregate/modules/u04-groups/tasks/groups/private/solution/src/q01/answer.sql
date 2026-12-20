SELECT customer_id, order_id, amount
FROM orders
WHERE status = '支払済み'
ORDER BY customer_id, order_id;
