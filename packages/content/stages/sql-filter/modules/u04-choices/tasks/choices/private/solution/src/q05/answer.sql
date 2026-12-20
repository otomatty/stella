SELECT code, category
FROM items
WHERE NOT (
    category = '文具'
    OR category = '書籍'
  );
