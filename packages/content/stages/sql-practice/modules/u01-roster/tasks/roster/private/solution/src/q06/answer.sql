SELECT b.booking_id, p.student_id, p.name
FROM sessions s
  JOIN bookings b
    ON b.session_id = s.session_id
  JOIN students p
    ON p.student_id = b.student_id
WHERE s.held_on >= DATE '2026-04-01'
  AND s.held_on < DATE '2026-05-01'
  AND b.state = '有効'
  AND s.room = 'A'
  AND s.format = '集合'
ORDER BY s.held_on, s.session_id, b.booking_id;
