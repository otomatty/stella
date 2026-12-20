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
ROLLBACK;
SELECT COUNT(*) AS orders, COALESCE(SUM(amount), 0) AS total
FROM orders
WHERE status = '支払済み'
  AND amount >= 3000
  AND paid_at >= TIMESTAMPTZ '2026-04-01 00:00+09'
  AND paid_at < TIMESTAMPTZ '2026-05-01 00:00+09';
