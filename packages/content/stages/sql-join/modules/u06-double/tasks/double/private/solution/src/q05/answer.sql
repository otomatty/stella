SELECT
  f.office_id,
  COUNT(DISTINCT t.trip_id) AS trips,
  COUNT(e.expense_id) AS expenses
FROM offices f
  LEFT JOIN trips t
    ON t.office_id = f.office_id
  LEFT JOIN expenses e
    ON e.trip_id = t.trip_id
GROUP BY f.office_id
ORDER BY f.office_id;
