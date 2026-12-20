SELECT c.customer_id, c.name, COUNT(o.order_id) AS n
FROM customers c
  LEFT JOIN orders o
    ON o.customer_id = c.customer_id
    AND o.status = '支払済み'
    AND o.amount >= 3000
WHERE c.customer_id >= 2
GROUP BY c.customer_id, c.name
ORDER BY c.customer_id;
