SELECT
  month,
  total - LAG(total) OVER (
    ORDER BY month
  ) AS diff,
  SUM(total) OVER (
    ORDER BY month ROWS BETWEEN UNBOUNDED PRECEDING
      AND CURRENT ROW
  ) AS running
FROM monthly
ORDER BY month;
