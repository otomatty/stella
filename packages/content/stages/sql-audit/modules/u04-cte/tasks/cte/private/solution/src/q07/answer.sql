WITH
  b AS (
    SELECT slip_id, COUNT(*) AS n, SUM(packing) AS yen
    FROM boxes
    GROUP BY slip_id
  )
SELECT d.slip_id, COALESCE(b.n, 0) AS boxes, d.fee + COALESCE(b.yen, 0) AS total
FROM dispatches d
  LEFT JOIN b
    ON b.slip_id = d.slip_id
ORDER BY d.slip_id;
