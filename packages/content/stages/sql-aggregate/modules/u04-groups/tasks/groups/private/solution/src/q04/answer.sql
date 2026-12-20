SELECT customer_id, status, COUNT(*) AS n
FROM orders
GROUP BY customer_id, status
ORDER BY customer_id, status;
