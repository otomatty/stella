CREATE TABLE allocations (
  id integer PRIMARY KEY,
  customer_id integer NOT NULL REFERENCES customers (customer_id),
  code text NOT NULL,
  UNIQUE (customer_id, code)
);
