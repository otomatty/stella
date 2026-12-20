BEGIN;
~
CREATE TABLE order_lines (
  ~ order_id integer NOT NULL REFERENCES orders (order_id),
  ~ line_no integer NOT NULL,
  ~ code text NOT NULL REFERENCES products (code),
  ~ unit_price integer NOT NULL CHECK (unit_price >= 0),
  ~ qty integer NOT NULL CHECK (qty > 0),
  ~ CHECK (line_no IS NOT NULL) ~
);
~
INSERT INTO order_lines (order_id, line_no, code, unit_price, qty) ~
SELECT order_id, line_no, code, unit_price, qty
FROM order_archive;
~
UPDATE products
SET price = 1800
WHERE code = 'A'
  AND price = 1500;
~
COMMIT;
~
SELECT COALESCE(SUM(l.qty * l.unit_price), 0) AS total
FROM orders o
  JOIN order_lines l
    ON l.order_id = o.order_id
WHERE o.status = '支払済み'
  AND o.amount >= 3000
  AND o.paid_at >= TIMESTAMPTZ '2026-04-01 00:00+09'
  AND o.paid_at < TIMESTAMPTZ '2026-05-01 00:00+09';
