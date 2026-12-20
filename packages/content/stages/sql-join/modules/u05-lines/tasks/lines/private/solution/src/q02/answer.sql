SELECT l.line_no, p.name, l.qty
FROM lines l
  JOIN products p
    ON p.code = l.code
WHERE l.order_id = 101
ORDER BY l.line_no;
