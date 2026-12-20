SELECT
  COUNT(*) AS orders,
  COUNT(DISTINCT customer_id) AS people,
  COALESCE(SUM(DISTINCT amount), 0) AS total
FROM orders
WHERE status = '支払済み'
  AND amount >= 3000
  AND paid_at >= TIMESTAMPTZ '2026-04-01 00:00+09'
  AND paid_at < TIMESTAMPTZ '2026-05-01 00:00+09';
