UPDATE stockroom
SET qty = 5
WHERE slot_id = 1
  AND qty = 0
RETURNING slot_id, code, qty;
