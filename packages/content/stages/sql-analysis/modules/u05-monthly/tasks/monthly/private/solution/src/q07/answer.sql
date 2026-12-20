WITH
  t AS (
    SELECT
      date_trunc('month', paid_at AT TIME ZONE 'Asia/Tokyo')::date AS month,
      SUM(yen) AS total
    FROM funding
    WHERE state = '確定'
      AND yen >= 1500
    GROUP BY month
  ),
  report AS (
    SELECT m.month, COALESCE(t.total, 0) AS total
    FROM months m
      LEFT JOIN t
        ON m.month = t.month
  )
SELECT month, total, total - LAG(total) OVER ( ORDER BY month ) AS diff
FROM report
ORDER BY month;
