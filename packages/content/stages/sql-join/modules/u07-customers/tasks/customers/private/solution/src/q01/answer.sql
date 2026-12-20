SELECT customer_id, order_id, amount
FROM orders
WHERE status = '支払済み'
  AND amount >= 3000
  AND paid_at >= TIMESTAMPTZ '2026-04-01 00:00+09'
  AND paid_at < TIMESTAMPTZ '2026-05-01 00:00+09'
ORDER BY customer_id, order_id;
