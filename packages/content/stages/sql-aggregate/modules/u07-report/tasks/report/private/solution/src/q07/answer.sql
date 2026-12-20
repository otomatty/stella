SELECT
  COUNT(*) AS gifts,
  COUNT(DISTINCT user_id) AS people,
  COALESCE(SUM(yen), 0) AS total
FROM donations
WHERE received_on >= DATE '2026-04-01'
  AND received_on < DATE '2026-05-01'
  AND state = '受領'
  AND yen >= 1000;
