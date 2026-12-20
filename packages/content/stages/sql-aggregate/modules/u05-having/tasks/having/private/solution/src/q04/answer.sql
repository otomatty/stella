SELECT customer_id, SUM(amount) AS total
FROM orders
WHERE status = '支払済み'
GROUP BY customer_id
HAVING SUM(amount) >= 6000
ORDER BY customer_id;
