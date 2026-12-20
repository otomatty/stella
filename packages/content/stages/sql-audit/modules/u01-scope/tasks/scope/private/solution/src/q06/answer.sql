SELECT COUNT(DISTINCT user_id) AS people, COALESCE(SUM(amount), 0) AS total
FROM payments
WHERE state = '確定'
  AND paid_at >= TIMESTAMPTZ '2026-04-01 00:00+09'
  AND paid_at < TIMESTAMPTZ '2026-05-01 00:00+09';
