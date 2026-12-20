SELECT f.office_id, f.name, COUNT(*) AS trips
FROM offices f
  LEFT JOIN trips t
    ON t.office_id = f.office_id
GROUP BY f.office_id, f.name
ORDER BY f.office_id;
