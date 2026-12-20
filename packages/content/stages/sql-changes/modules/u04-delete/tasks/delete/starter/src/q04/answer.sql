-- 問4　修正　削除の範囲を狭める
DELETE FROM drafts
WHERE state = '仮'
RETURNING draft_id, code;
