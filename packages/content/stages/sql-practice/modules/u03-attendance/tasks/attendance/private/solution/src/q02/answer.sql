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
SELECT b.booking_id, b.student_id
FROM sessions s
  LEFT JOIN bookings b
    ON b.session_id = s.session_id
    AND b.state = '有効'
  LEFT JOIN latest l
    ON l.booking_id = b.booking_id
WHERE s.held_on >= DATE '2026-04-01'
  AND s.held_on < DATE '2026-05-01'
  AND l.result = '出席'
ORDER BY b.booking_id;
