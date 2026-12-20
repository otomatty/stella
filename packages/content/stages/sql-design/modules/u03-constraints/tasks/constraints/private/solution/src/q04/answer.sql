CREATE TABLE packs (
  id integer PRIMARY KEY,
  qty integer NOT NULL CHECK (qty >= 1)
);
