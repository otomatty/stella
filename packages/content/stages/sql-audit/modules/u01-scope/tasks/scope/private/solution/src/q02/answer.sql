SELECT order_id, amount
FROM orders
WHERE ordered_on >= DATE '2026-04-01'
  AND ordered_on < DATE '2026-05-01'
  AND status = '支払済み'
ORDER BY order_id;
