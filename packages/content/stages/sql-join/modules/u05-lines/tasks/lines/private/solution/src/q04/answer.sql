SELECT line_no, unit_price, qty, unit_price * qty AS subtotal
FROM lines
WHERE order_id = 101
ORDER BY line_no;
