-- 問4　修正　二度目の操作を直す
BEGIN;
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
  );
INSERT INTO booking_log (log_id, booking_id, action)
VALUES (301, 204, '再予約');
COMMIT;
SELECT booking_id, state
FROM bookings
WHERE booking_id = 204;
