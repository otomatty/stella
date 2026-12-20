SELECT l.order_id, l.line_no, l.unit_price, p.price
FROM lines l
  JOIN products p
    ON p.code = l.code
ORDER BY l.order_id, l.line_no;
