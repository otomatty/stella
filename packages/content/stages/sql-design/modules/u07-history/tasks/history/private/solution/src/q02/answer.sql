BEGIN;
UPDATE products
SET price = 1800
WHERE code = 'A'
  AND price = 1500;
COMMIT;
SELECT l.order_id, l.line_no, l.unit_price, p.price
FROM lines l
  JOIN products p
    ON p.code = l.code
WHERE l.code = 'A'
ORDER BY l.order_id, l.line_no;
