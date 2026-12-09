-- 本の取り込みごとの一意な印。取り込みの最初の文 (本の行の upsert) が効いたかを、後続の文が
-- この印で確かめる (同じ旧版・同じ時刻で始まった別の取り込みと区別するため)。
-- 既存の行は書き換えない (NULL のまま)。API の応答には返さない。
ALTER TABLE books ADD COLUMN import_token TEXT;
