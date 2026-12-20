SELECT
  b.bus_id,
  b.capacity - COALESCE(SUM(r.seats), 0) AS seats,
  ROUND(100.0 * COALESCE(SUM(r.seats), 0) / b.capacity, 1) AS pct
FROM buses b
  LEFT JOIN reserved r
    ON r.bus_id = b.bus_id
    AND r.state = '有効'
GROUP BY b.bus_id, b.capacity
ORDER BY b.bus_id;
