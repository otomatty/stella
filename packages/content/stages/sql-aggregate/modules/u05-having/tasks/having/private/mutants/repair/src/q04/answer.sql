SELECT customer_id, SUM(amount) AS total
FROM orders
WHERE status = '支払済み'
  AND amount >= 6000
GROUP BY customer_id
ORDER BY customer_id;
