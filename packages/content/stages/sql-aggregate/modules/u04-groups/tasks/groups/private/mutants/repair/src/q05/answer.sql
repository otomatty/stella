SELECT team, SUM(jobs) AS jobs
FROM shifts
GROUP BY team, worker_id
ORDER BY team;
