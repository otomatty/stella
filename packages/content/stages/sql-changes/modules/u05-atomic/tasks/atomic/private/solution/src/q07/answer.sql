BEGIN;
WITH
  changed AS (
    UPDATE permits
    SET state = '承認'
    WHERE permit_id = 2
      AND state = '保留'
    RETURNING permit_id
  )
INSERT INTO permit_log (log_id, permit_id, action)
SELECT 20, permit_id, '承認'
FROM changed;
COMMIT;
