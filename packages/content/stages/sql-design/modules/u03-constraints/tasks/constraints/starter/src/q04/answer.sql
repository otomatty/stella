-- 問4　修正　0と未入力を両方防ぐ
CREATE TABLE packs (id integer PRIMARY KEY, qty integer CHECK (qty >= 1));
