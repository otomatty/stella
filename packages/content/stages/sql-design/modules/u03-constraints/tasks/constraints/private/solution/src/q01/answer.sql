SELECT o.order_id, l.line_no, l.qty
FROM orders o
  JOIN lines l
    ON l.order_id = o.order_id
WHERE o.order_id IN (101, 103)
ORDER BY o.order_id, l.line_no;
