-- 問3　修正　未登録を残さない
BEGIN;
ALTER TABLE jobs
ADD COLUMN priority integer DEFAULT 1;
COMMIT;
