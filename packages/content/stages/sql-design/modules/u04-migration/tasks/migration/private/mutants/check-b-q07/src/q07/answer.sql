BEGIN;
ALTER TABLE machines
ADD COLUMN state text NOT NULL DEFAULT '未分類';
UPDATE machines
SET
  state = CASE
    WHEN installed_on <= DATE '2026-01-01' THEN '要点検'
    ELSE '通常'
  END;
COMMIT;
