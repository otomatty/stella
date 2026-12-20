SELECT order_id, amount, shipping, amount + shipping AS billed
FROM orders
ORDER BY order_id;
