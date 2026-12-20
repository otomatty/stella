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
SELECT booking_id, state
FROM bookings
WHERE booking_id = 204;
