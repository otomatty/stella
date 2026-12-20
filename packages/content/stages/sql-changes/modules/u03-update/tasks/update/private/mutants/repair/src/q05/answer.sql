UPDATE jobs
SET state = '作業中'
WHERE job_id = 2
RETURNING job_id, state;
