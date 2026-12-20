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
SELECT order_id, line_no, code, unit_price, qty
FROM order_archive;
COMMIT;
