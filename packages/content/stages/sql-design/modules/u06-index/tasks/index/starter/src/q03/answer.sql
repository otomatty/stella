-- 問3　修正　列の順序を直す
CREATE INDEX orders_customer_day ON orders (ordered_on DESC, customer_id);
