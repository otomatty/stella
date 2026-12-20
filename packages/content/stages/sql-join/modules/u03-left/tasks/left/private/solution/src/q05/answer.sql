SELECT
  c.customer_id,
  COUNT(o.order_id) AS orders,
  COALESCE(SUM(o.amount), 0) AS total
FROM customers c
  LEFT JOIN orders o
    ON o.customer_id = c.customer_id
GROUP BY c.customer_id
ORDER BY c.customer_id;
