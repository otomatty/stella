SELECT month, total, LAG(total) OVER ( ORDER BY month ) - total AS diff
FROM monthly
ORDER BY month;
