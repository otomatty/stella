-- 問3　修正　比較しない先頭を直す
SELECT month, total, total - LAG(total, 1, 0) OVER ( ORDER BY month ) AS diff
FROM monthly
WHERE month >= DATE '2026-04-01'
  AND month < DATE '2026-08-01'
ORDER BY month;
