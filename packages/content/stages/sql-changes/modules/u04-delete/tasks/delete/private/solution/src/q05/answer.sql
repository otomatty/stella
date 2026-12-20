BEGIN;
DELETE FROM drafts
WHERE draft_id = 7
  AND state = '仮'
RETURNING draft_id;
ROLLBACK;
SELECT draft_id, state
FROM drafts
WHERE draft_id = 7;
