UPDATE repairs
SET cost = 1200, state = '見積済み'
WHERE repair_id = 31
  AND state = '依頼中'
  AND cost = 0
RETURNING repair_id, cost, state;
