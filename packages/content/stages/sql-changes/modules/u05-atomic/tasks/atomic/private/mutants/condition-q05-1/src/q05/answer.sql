BEGIN;
~
UPDATE orders
SET status = 'キャンセル'
WHERE order_id = 102
  AND status = '支払済み';
~
INSERT INTO change_log (log_id, order_id, action)
VALUES (702, 102, 'キャンセル');
~
COMMIT;
