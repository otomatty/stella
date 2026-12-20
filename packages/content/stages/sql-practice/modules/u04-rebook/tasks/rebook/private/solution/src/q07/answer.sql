BEGIN;
WITH
  c AS (
    UPDATE returns_store
    SET state = '返却済み'
    WHERE loan_id = 10
      AND state = '貸出中'
    RETURNING loan_id
  )
INSERT INTO return_log (log_id, loan_id, action)
SELECT 20, loan_id, '返却'
FROM c;
COMMIT;
