SELECT month, total, LAG(total) OVER ( ORDER BY month ) AS previous
FROM monthly
ORDER BY month;
