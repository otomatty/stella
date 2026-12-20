BEGIN;
INSERT INTO stockroom (slot_id, code, qty)
VALUES (11, '010', 0);
SELECT slot_id, code, qty
FROM stockroom
WHERE slot_id = 11;
ROLLBACK;
