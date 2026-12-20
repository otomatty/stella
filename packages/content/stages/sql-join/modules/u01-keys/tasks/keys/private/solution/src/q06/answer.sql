SELECT l.line_no, l.code, l.qty
FROM lines l
WHERE l.order_id = 101
ORDER BY l.line_no;
