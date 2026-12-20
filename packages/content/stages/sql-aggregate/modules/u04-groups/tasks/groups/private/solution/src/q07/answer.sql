SELECT
  office_id,
  COUNT(*) AS meals,
  COUNT(DISTINCT user_id) AS people,
  SUM(amount) AS total
FROM lunch
GROUP BY office_id
ORDER BY office_id;
