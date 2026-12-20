SELECT order_id, COUNT(*) AS n
FROM lines
GROUP BY order_id
ORDER BY order_id;
