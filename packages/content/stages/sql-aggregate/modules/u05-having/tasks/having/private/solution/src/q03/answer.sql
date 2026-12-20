SELECT customer_id, COUNT(*) AS n
FROM orders
WHERE status = '支払済み'
GROUP BY customer_id
HAVING COUNT(*) >= 2
ORDER BY customer_id;
