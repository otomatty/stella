SELECT order_id, ROUND((amount + shipping)::numeric / 3, 2) AS share
FROM orders
WHERE status = '支払済み'
ORDER BY order_id;
