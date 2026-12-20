SELECT s.held_on, s.session_id, b.booking_id, p.name
FROM sessions s
  JOIN bookings b
    ON b.session_id = s.session_id
  JOIN students p
    ON p.student_id = b.student_id
WHERE b.applied_on >= DATE '2026-04-01'
  AND b.applied_on < DATE '2026-05-01'
  AND b.state = '有効'
ORDER BY s.held_on, s.session_id, b.booking_id;
