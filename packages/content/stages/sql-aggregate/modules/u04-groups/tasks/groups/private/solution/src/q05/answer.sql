SELECT team, SUM(jobs) AS jobs
FROM shifts
GROUP BY team
ORDER BY team;
