BEGIN;
ALTER TABLE drafts
ADD COLUMN channel text NOT NULL DEFAULT '未分類';
INSERT INTO migration_log (log_id, action)
VALUES (9, '区分追加');
COMMIT;
