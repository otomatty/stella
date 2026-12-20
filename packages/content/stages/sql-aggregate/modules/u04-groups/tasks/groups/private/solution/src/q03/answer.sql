SELECT customer_id, COUNT(*) AS orders, SUM(amount) AS total
FROM orders
WHERE status = '支払済み'
  AND amount >= 3000
  AND paid_at >= TIMESTAMPTZ '2026-04-01 00:00+09'
  AND paid_at < TIMESTAMPTZ '2026-05-01 00:00+09'
GROUP BY customer_id
ORDER BY customer_id;
