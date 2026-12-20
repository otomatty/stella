SELECT code, name
FROM items
WHERE category IN ('文具', '書籍')
  AND name LIKE '%青%';
