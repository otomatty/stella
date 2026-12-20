BEGIN;
ALTER TABLE stockroom
ADD COLUMN label text;
UPDATE stockroom
SET
  label = CASE
    WHEN qty = 0 THEN '空'
    ELSE '在庫あり'
  END;
ALTER TABLE stockroom
ALTER COLUMN label
SET NOT NULL;
ALTER TABLE stockroom
ALTER COLUMN label
SET DEFAULT '確認前';
COMMIT;
