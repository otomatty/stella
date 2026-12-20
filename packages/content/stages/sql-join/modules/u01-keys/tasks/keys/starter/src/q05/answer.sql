-- 問5　修正　番号の意味を見直す
SELECT o.order_id, o.customer_id
FROM orders o
WHERE o.customer_id = 102;
