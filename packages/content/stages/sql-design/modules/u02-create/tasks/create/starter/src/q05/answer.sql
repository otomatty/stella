-- 問5　修正　注文ごとに番号を振り直す
CREATE TABLE details (order_id integer, line_no integer PRIMARY KEY, code text);
