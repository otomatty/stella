SELECT
  room_id,
  month,
  kwh,
  kwh - LAG(kwh) OVER (
    PARTITION BY room_id
    ORDER BY month
  ) AS diff,
  SUM(kwh) OVER (
    PARTITION BY room_id
    ORDER BY month ROWS BETWEEN UNBOUNDED PRECEDING
      AND CURRENT ROW
  ) AS running
FROM energy
ORDER BY room_id, month;
