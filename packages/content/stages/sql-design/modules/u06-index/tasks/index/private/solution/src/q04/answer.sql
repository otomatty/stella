CREATE INDEX orders_search ON orders (customer_id, ordered_on DESC, order_id);
EXPLAIN
SELECT order_id, ordered_on
FROM orders
WHERE customer_id = 1
ORDER BY ordered_on DESC, order_id;
SELECT order_id, ordered_on
FROM orders
WHERE customer_id = 1
ORDER BY ordered_on DESC, order_id;
