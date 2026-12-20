CREATE TABLE details (
  order_id integer,
  line_no integer,
  code text,
  PRIMARY KEY (order_id, line_no)
);
