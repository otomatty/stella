SELECT code, name
FROM items
WHERE (
    category = '文具'
    OR category = '書籍'
  )
  AND stock > 0;
