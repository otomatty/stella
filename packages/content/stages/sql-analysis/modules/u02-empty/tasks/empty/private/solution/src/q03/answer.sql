WITH
  v AS (
    SELECT
      date_trunc('month', seen_at AT TIME ZONE 'Asia/Tokyo')::date AS month,
      COUNT(*) AS n
    FROM visits
    GROUP BY month
  )
SELECT m.month, COALESCE(v.n, 0) AS visits
FROM months m
  LEFT JOIN v
    ON v.month = m.month
ORDER BY m.month;
