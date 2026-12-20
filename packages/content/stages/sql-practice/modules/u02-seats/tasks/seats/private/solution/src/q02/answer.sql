SELECT s.session_id, s.capacity, COUNT(b.booking_id) AS active
FROM sessions s
  LEFT JOIN bookings b
    ON b.session_id = s.session_id
    AND b.state = '有効'
WHERE s.held_on >= DATE '2026-04-01'
  AND s.held_on < DATE '2026-05-01'
GROUP BY s.session_id, s.capacity
ORDER BY s.session_id;
