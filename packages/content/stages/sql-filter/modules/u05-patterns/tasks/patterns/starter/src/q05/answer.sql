-- 問5　修正　先頭の文字だけで探す
SELECT code, name
FROM items
WHERE category IN ('文具', '書籍')
  AND name LIKE '%青%';
