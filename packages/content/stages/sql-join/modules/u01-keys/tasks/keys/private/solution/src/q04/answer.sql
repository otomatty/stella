SELECT o.customer_id, o.order_id, o.amount
FROM orders AS o
WHERE o.customer_id = 1
ORDER BY o.order_id;
