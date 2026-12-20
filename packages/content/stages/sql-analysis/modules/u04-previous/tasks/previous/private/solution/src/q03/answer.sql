SELECT month, total, total - LAG(total) OVER ( ORDER BY month ) AS diff
FROM monthly
ORDER BY month;
