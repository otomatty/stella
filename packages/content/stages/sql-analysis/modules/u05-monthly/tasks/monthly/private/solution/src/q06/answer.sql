WITH
  totals AS (
    SELECT
      date_trunc('month', paid_at AT TIME ZONE 'Asia/Tokyo')::date AS month,
      SUM(amount) AS total
    FROM orders
    WHERE status = '支払済み'
      AND amount >= 3000
      AND paid_at >= TIMESTAMPTZ '2026-04-01 00:00+09'
      AND paid_at < TIMESTAMPTZ '2026-08-01 00:00+09'
    GROUP BY month
  ),
  report AS (
    SELECT m.month, COALESCE(t.total, 0) AS total
    FROM months m
      LEFT JOIN totals t
        ON m.month = t.month
  )
SELECT
  month,
  total,
  total - LAG(total) OVER (
    ORDER BY month
  ) AS diff,
  SUM(total) OVER (
    ORDER BY month ROWS BETWEEN UNBOUNDED PRECEDING
      AND CURRENT ROW
  ) AS running
FROM report
WHERE month >= DATE '2026-05-01'
  AND month < DATE '2026-08-01'
ORDER BY month;
