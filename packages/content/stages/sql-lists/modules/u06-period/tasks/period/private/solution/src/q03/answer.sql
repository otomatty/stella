SELECT order_id, ordered_on
FROM orders
WHERE ordered_on >= DATE '2026-04-01'
  AND ordered_on < DATE '2026-05-01'
ORDER BY order_id;
