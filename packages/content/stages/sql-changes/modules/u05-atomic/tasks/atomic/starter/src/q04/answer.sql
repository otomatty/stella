-- 問4　修正　確定の位置を直す
BEGIN;
UPDATE jobs
SET state = '作業中'
WHERE job_id = 2
  AND state = '待機';
COMMIT;
INSERT INTO job_log (log_id, job_id, action)
VALUES (22, 2, '着手');
