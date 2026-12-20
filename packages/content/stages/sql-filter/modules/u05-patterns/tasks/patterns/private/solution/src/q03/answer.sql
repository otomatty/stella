SELECT code, name, price
FROM items
WHERE category IN ('文具', '書籍', '雑貨')
  AND price <= 500;
