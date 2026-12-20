SELECT s.session_id, s.capacity - COUNT(b.booking_id) AS seats
FROM sessions s
  LEFT JOIN bookings b
    ON b.session_id = s.session_id
    AND b.state = '有効'
WHERE s.session_id = 13
GROUP BY s.session_id, s.capacity;
