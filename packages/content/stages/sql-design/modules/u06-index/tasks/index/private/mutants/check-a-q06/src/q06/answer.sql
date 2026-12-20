CREATE INDEX lines_code_order ON lines (order_id, code);
EXPLAIN
SELECT order_id, line_no
FROM lines
WHERE code = 'A'
ORDER BY order_id, line_no;
SELECT order_id, line_no
FROM lines
WHERE code = 'A'
ORDER BY order_id, line_no;
