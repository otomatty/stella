BEGIN;
WITH
  changed AS (
    UPDATE bookings
    SET state = '有効'
    WHERE booking_id = 204
      AND session_id = 13
      AND student_id = 3
      AND state = 'キャンセル'
      AND (
        SELECT COUNT(*)
        FROM bookings
        WHERE session_id = 13
          AND state = '有効'
      ) < (
        SELECT capacity
        FROM sessions
        WHERE session_id = 13
      )
    RETURNING booking_id
  )
INSERT INTO booking_log (log_id, booking_id, action)
SELECT 301, booking_id, '再予約'
FROM changed;
COMMIT;
SELECT s.session_id, s.capacity - COUNT(b.booking_id) AS seats
FROM sessions s
  LEFT JOIN bookings b
    ON b.session_id = s.session_id
    AND b.state = '有効'
WHERE s.session_id = 13
GROUP BY s.session_id, s.capacity;
