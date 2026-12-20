DELETE FROM drafts
WHERE state = '仮'
RETURNING draft_id, code;
