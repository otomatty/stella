-- 問5　修正　人数が増えた原因を直す
SELECT b.booking_id, l.result
FROM sessions s
  JOIN bookings b
    ON b.session_id = s.session_id
  LEFT JOIN attendance l
    ON l.booking_id = b.booking_id
WHERE s.held_on >= DATE '2026-04-01'
  AND s.held_on < DATE '2026-05-01'
  AND b.state = '有効'
ORDER BY b.booking_id;
