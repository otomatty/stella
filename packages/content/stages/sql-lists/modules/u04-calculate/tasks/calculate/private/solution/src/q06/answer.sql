SELECT shift_id, ROUND(pay::numeric / jobs, 1) AS per_job
FROM shifts
ORDER BY shift_id;
