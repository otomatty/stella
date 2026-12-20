SELECT c.customer_id, COUNT(o.order_id) AS orders
FROM customers c
  LEFT JOIN orders o
    ON o.customer_id = c.customer_id
GROUP BY c.customer_id
ORDER BY c.customer_id;
