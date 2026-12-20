BEGIN;
WITH
  changed AS (
    UPDATE orders
    SET status = 'キャンセル'
    WHERE order_id = 102
      AND status = '支払済み'
    RETURNING order_id
  )
INSERT INTO change_log (log_id, order_id, action)
SELECT 702, order_id, 'キャンセル'
FROM changed;
COMMIT;
