-- 問5　修正　条件が広すぎる検索
SELECT draft_id, code, state
FROM drafts
WHERE state = '仮';
