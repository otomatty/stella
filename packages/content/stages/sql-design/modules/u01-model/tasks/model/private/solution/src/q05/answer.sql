SELECT l.order_id, l.line_no, l.qty * l.unit_price AS subtotal
FROM lines l
WHERE l.code = 'A'
ORDER BY l.order_id, l.line_no;
