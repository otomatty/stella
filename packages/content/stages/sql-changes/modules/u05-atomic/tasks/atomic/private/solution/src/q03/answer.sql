BEGIN;
WITH
  changed AS (
    UPDATE jobs
    SET state = '作業中'
    WHERE job_id = 2
      AND state = '待機'
    RETURNING job_id
  )
INSERT INTO job_log (log_id, job_id, action)
SELECT 22, job_id, '着手'
FROM changed;
SELECT log_id, job_id, action
FROM job_log
WHERE log_id = 22;
ROLLBACK;
