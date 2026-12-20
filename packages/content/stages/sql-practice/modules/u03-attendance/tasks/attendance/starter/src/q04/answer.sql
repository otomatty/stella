-- 問4　修正　重複した報告を直す
SELECT
  s.session_id,
  COUNT(
    CASE
      WHEN l.result = '出席' THEN 1
    END
  ) AS present
FROM sessions s
  LEFT JOIN bookings b
    ON b.session_id = s.session_id
    AND b.state = '有効'
  LEFT JOIN attendance l
    ON l.booking_id = b.booking_id
WHERE s.held_on >= DATE '2026-04-01'
  AND s.held_on < DATE '2026-05-01'
GROUP BY s.session_id
ORDER BY s.session_id;
