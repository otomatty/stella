SELECT o.order_id, SUM(l.unit_price * l.qty + o.shipping) AS billed
FROM orders o
  JOIN lines l
    ON l.order_id = o.order_id
GROUP BY o.order_id
ORDER BY o.order_id;
