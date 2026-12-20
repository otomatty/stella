SELECT
  m.month,
  COUNT(DISTINCT v.member_id) AS people,
  COALESCE(SUM(v.fee), 0) AS total
FROM months m
  LEFT JOIN visits v
    ON m.month = date_trunc('month', v.seen_at AT TIME ZONE 'Asia/Tokyo')::date
GROUP BY m.month
ORDER BY m.month;
