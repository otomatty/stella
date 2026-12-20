CREATE TABLE seats (
  id integer PRIMARY KEY,
  room_id integer NOT NULL,
  seat_no integer NOT NULL,
  UNIQUE (room_id, seat_no)
);
