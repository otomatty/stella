CREATE TABLE seats (
  id integer PRIMARY KEY,
  room_id integer NOT NULL,
  seat_no integer UNIQUE NOT NULL
);
