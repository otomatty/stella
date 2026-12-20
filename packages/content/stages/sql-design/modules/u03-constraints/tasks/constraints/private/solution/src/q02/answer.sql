CREATE TABLE labels (
  id integer PRIMARY KEY,
  customer_id integer NOT NULL REFERENCES customers (customer_id)
);
