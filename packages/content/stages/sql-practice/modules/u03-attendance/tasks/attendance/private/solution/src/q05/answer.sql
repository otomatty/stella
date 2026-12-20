WITH
  ranked AS (
    SELECT
      booking_id,
      result,
      ROW_NUMBER() OVER (
        PARTITION BY booking_id
        ORDER BY recorded_at DESC, log_id DESC
      ) AS pos
    FROM attendance
  ),
  latest AS (
    SELECT booking_id, result
    FROM ranked
    WHERE pos = 1
  ),
  raw AS (
    SELECT
      date_trunc('month', s.held_on)::date AS month,
      COUNT(
        CASE
          WHEN l.result = '出席' THEN 1
        END
      ) AS visits,
      COUNT(
        DISTINCT CASE
          WHEN l.result = '出席' THEN b.student_id
        END
      ) AS people
    FROM sessions s
      LEFT JOIN bookings b
        ON b.session_id = s.session_id
      AND b.state = '有効'
      LEFT JOIN latest l
        ON l.booking_id = b.booking_id
    GROUP BY month
  ),
  totals AS (
    SELECT m.month, COALESCE(r.visits, 0) AS visits, COALESCE(r.people, 0) AS people
    FROM months m
      LEFT JOIN raw r
        ON m.month = r.month
  )
SELECT month, visits, people, people - LAG(people) OVER ( ORDER BY month ) AS diff
FROM totals
WHERE month >= DATE '2026-04-01'
  AND month < DATE '2026-06-01'
ORDER BY month;
