SELECT code, stock
FROM items
WHERE stock > 0
ORDER BY stock, code
LIMIT 2;
