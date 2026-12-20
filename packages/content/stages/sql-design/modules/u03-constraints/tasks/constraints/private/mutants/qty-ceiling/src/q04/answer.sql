CREATE TABLE packs (
  id integer PRIMARY KEY,
  qty integer NOT NULL CHECK (qty BETWEEN 1 AND 12)
);
