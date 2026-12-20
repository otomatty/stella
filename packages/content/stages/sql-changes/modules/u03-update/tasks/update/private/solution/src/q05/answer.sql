UPDATE jobs
SET state = '作業中'
WHERE job_id = 2
  AND state = '待機'
RETURNING job_id, state;
