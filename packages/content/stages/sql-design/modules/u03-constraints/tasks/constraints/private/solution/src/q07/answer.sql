CREATE TABLE rentals (
  item_id integer REFERENCES catalog (item_id),
  rental_no integer,
  days integer NOT NULL CHECK (days >= 1),
  PRIMARY KEY (item_id, rental_no)
);
