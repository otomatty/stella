SELECT
  m.month,
  COUNT(d.delivery_id) AS deliveries,
  COALESCE(SUM(d.boxes), 0) AS boxes
FROM months m
  LEFT JOIN deliveries d
    ON m.month = date_trunc('month', d.arrived_at AT TIME ZONE 'Asia/Tokyo')::date
GROUP BY m.month
ORDER BY m.month;
