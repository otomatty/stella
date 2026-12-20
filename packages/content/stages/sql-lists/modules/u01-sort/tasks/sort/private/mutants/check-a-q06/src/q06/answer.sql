SELECT code, name, price
FROM items
WHERE stock >= 1
ORDER BY price, code DESC;
