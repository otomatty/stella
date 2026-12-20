BEGIN;
UPDATE drafts
SET state = '確定'
WHERE draft_id = 7
  AND state = '仮';
SELECT draft_id, state
FROM drafts
WHERE draft_id = 7;
ROLLBACK;
