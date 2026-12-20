-- 問5　修正　部署の中で細かく分け過ぎない
SELECT team, SUM(jobs) AS jobs
FROM shifts
GROUP BY team, worker_id
ORDER BY team;
