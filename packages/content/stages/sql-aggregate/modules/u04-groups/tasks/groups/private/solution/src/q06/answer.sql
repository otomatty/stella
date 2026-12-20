SELECT
  branch,
  state,
  COUNT(*) AS n,
  COUNT(DISTINCT user_id) AS people,
  SUM(amount) AS total
FROM payments
GROUP BY branch, state
ORDER BY branch, state;
