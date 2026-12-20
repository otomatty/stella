BEGIN;
INSERT INTO drafts (draft_id, code, state)
VALUES (32, '032', '確定');
COMMIT;
SELECT draft_id, code, state
FROM drafts
WHERE draft_id = 32;
