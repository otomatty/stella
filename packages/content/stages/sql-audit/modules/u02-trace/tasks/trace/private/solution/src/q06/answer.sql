SELECT t.trip_id, COUNT(*) AS copies, (COUNT(*) -1) * t.allowance AS extra
FROM trips t
  JOIN expenses e
    ON e.trip_id = t.trip_id
GROUP BY t.trip_id, t.allowance
HAVING COUNT(*) > 1
ORDER BY t.trip_id;
