CREATE TABLE details (
  order_id integer REFERENCES orders (order_id),
  line_no integer,
  qty integer NOT NULL CHECK (qty > 0),
  PRIMARY KEY (order_id, line_no)
);
