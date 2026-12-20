SELECT customer_id, order_id
FROM orders
WHERE status <> 'キャンセル';
