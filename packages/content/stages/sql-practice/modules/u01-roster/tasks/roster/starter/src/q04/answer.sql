-- 問4　修正　名簿に余分な情報を含めない
SELECT b.booking_id, p.name, p.memo
FROM sessions s
  JOIN bookings b
    ON b.session_id = s.session_id
  JOIN students p
    ON p.student_id = b.student_id
WHERE s.held_on >= DATE '2026-04-01'
  AND s.held_on < DATE '2026-05-01'
  AND b.state = '有効'
ORDER BY b.booking_id;
