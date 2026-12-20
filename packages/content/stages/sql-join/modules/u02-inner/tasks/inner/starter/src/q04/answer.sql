-- 問4　修正　列の所属を確かめる
SELECT o.order_id, customer_id, c.name
FROM customers c
  JOIN orders o
    ON o.customer_id = c.customer_id
ORDER BY o.order_id;
