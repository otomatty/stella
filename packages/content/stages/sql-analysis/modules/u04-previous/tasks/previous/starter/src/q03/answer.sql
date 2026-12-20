-- 問3　修正　前月差の向きを確認する
SELECT month, total, LAG(total) OVER ( ORDER BY month ) - total AS diff
FROM monthly
ORDER BY month;
