SELECT f.office_id, COUNT(t.trip_id) AS trips
FROM offices f
  LEFT JOIN trips t
    ON t.office_id = f.office_id
    AND t.state = '承認'
    AND t.start_on >= DATE '2026-04-01'
    AND t.start_on < DATE '2026-05-01'
GROUP BY f.office_id
ORDER BY f.office_id;
