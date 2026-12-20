SELECT customer_id, SUM(amount) AS total
FROM orders
WHERE amount >= 3000
GROUP BY customer_id
ORDER BY customer_id;
