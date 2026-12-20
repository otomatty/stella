SELECT
  date_trunc('month', seen_at AT TIME ZONE 'Asia/Tokyo')::date AS month,
  COUNT(*) AS visits
FROM visits
GROUP BY month
ORDER BY month;
