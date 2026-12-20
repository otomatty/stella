SELECT team_id, COUNT(*) AS n, SUM(days) AS total_days
FROM rental
WHERE state = '承認'
GROUP BY team_id
HAVING SUM(days) >= 5
ORDER BY team_id;
