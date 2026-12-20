-- 問6　修正　先に小数を失わない
SELECT shift_id, ROUND(pay / jobs, 1) AS per_job
FROM shifts
ORDER BY shift_id;
