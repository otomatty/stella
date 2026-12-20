UPDATE stockroom
SET qty = 5
WHERE slot_id = 1
RETURNING slot_id, code, qty;
