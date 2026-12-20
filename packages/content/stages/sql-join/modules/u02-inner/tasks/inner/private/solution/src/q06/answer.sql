SELECT t.trip_id, f.name, t.allowance
FROM trips t
  JOIN offices f
    ON t.office_id = f.office_id
WHERE t.state = '承認'
ORDER BY t.start_on, t.trip_id;
