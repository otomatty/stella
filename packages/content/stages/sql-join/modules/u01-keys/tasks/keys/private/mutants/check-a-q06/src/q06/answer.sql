SELECT l.line_no, l.code, l.qty
FROM lines l
WHERE l.line_no = 1
ORDER BY l.line_no;
