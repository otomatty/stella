WITH
  e AS (
    SELECT trip_id, SUM(yen) AS yen
    FROM expenses
    GROUP BY trip_id
  )
SELECT
  t.trip_id,
  COALESCE(e.yen, 0) AS expenses,
  COALESCE(e.yen, 0) + t.allowance AS total
FROM trips t
  LEFT JOIN e
    ON e.trip_id = t.trip_id
WHERE t.state = '承認'
ORDER BY t.trip_id;
