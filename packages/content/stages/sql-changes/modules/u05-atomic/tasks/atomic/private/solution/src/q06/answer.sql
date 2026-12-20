BEGIN;
WITH
  changed AS (
    UPDATE stockroom
    SET qty = 5
    WHERE slot_id = 1
      AND qty = 0
    RETURNING slot_id, qty
  )
INSERT INTO stock_moves (log_id, slot_id, qty)
SELECT 20, slot_id, qty
FROM changed;
COMMIT;
