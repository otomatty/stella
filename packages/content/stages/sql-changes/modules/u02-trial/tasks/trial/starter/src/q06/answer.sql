-- 問6　修正　確定の取り違えを直す
BEGIN;
INSERT INTO drafts (draft_id, code, state)
VALUES (33, '033', '仮');
ROLLBACK;
SELECT draft_id, code
FROM drafts
WHERE draft_id = 33;
