SELECT
  EXTRACT(
    MONTH
    FROM seen_at
  ) AS month,
  COUNT(*) AS visits
FROM visits
GROUP BY month
ORDER BY month;
