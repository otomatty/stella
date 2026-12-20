SELECT customer_id, COUNT(*) AS orders, SUM(amount) AS total
FROM orders
WHERE status = '支払済み'
  AND paid_at >= TIMESTAMPTZ '2026-04-01 00:00+09'
  AND paid_at < TIMESTAMPTZ '2026-05-01 00:00+09'
GROUP BY customer_id
HAVING SUM(amount) >= 6000
ORDER BY customer_id;
