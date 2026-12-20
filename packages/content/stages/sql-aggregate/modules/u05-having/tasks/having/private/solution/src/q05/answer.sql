SELECT area, COUNT(*) AS n, SUM(fee) AS total
FROM parcels
WHERE fee >= 500
GROUP BY area
HAVING COUNT(*) >= 2
ORDER BY area;
