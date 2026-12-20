SELECT c.customer_id, COUNT(o.order_id) AS n
FROM customers c
  LEFT JOIN orders o
    ON o.customer_id = c.customer_id
    AND o.status = '支払済み'
GROUP BY c.customer_id
ORDER BY c.customer_id;
