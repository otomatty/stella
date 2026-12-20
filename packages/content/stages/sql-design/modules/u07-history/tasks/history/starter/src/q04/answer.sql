-- 問4　修正　単価を現在価格に置き換えない
BEGIN;
CREATE TABLE order_lines (
  order_id integer REFERENCES orders (order_id),
  line_no integer,
  code text NOT NULL REFERENCES products (code),
  unit_price integer NOT NULL CHECK (unit_price >= 0),
  qty integer NOT NULL CHECK (qty > 0),
  PRIMARY KEY (order_id, line_no)
);
INSERT INTO order_lines (order_id, line_no, code, unit_price, qty)
SELECT a.order_id, a.line_no, a.code, p.price, a.qty
FROM order_archive a
  JOIN products p
    ON p.code = a.code;
COMMIT;
