SELECT c.customer_id, COALESCE(SUM(o.amount), 0) AS total
FROM customers c
  LEFT JOIN orders o
    ON o.customer_id = c.customer_id
    AND o.status = '支払済み'
GROUP BY c.customer_id
ORDER BY c.customer_id;
