CREATE VIEW paid_orders AS
SELECT order_id, customer_id, amount
FROM orders
WHERE status = '支払済み';
