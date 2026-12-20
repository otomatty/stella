SELECT o.order_id, c.customer_id, c.name
FROM orders o
  JOIN customers c
    ON c.customer_id = o.customer_id
ORDER BY o.order_id;
