SELECT DISTINCT customer_id
FROM orders
WHERE status = '支払済み'
ORDER BY customer_id;
