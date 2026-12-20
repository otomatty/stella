SELECT
  date_trunc('month', fetched_at AT TIME ZONE 'Asia/Tokyo')::date AS month,
  COUNT(*) AS downloads,
  COUNT(DISTINCT member_id) AS people
FROM downloads
GROUP BY month
ORDER BY month;
