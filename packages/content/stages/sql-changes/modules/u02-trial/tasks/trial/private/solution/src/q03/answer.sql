BEGIN;
INSERT INTO drafts (draft_id, code, state)
VALUES (31, '031', '仮');
SELECT draft_id, code
FROM drafts
WHERE draft_id = 31;
ROLLBACK;
