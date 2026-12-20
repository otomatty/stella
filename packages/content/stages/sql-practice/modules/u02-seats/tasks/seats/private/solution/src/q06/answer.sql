WITH
  ranked AS (
    SELECT
      booking_id,
      result,
      ROW_NUMBER() OVER (
        PARTITION BY booking_id
        ORDER BY recorded_at DESC, log_id DESC
      ) AS pos
    FROM attendance
  ),
  latest AS (
    SELECT booking_id, result
    FROM ranked
    WHERE pos = 1
  )
SELECT
  s.room,
  COUNT(b.booking_id) AS active,
  COUNT(
    CASE
      WHEN l.result = '出席' THEN 1
    END
  ) AS present,
  ROUND(
    100.0 * COUNT(
      CASE
        WHEN l.result = '出席' THEN 1
      END
    ) / NULLIF(COUNT(b.booking_id), 0),
    1
  ) AS pct
FROM sessions s
  LEFT JOIN bookings b
    ON b.session_id = s.session_id
    AND b.state = '有効'
  LEFT JOIN latest l
    ON l.booking_id = b.booking_id
WHERE s.held_on >= DATE '2026-04-01'
  AND s.held_on < DATE '2026-05-01'
GROUP BY s.room
ORDER BY s.room;
