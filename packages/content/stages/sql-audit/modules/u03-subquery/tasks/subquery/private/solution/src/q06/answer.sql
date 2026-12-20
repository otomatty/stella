SELECT t.trip_id, t.staff_id
FROM trips t
WHERE t.state = '承認'
  AND NOT EXISTS (
    SELECT 1
    FROM expenses e
    WHERE e.trip_id = t.trip_id
  )
ORDER BY t.trip_id;
