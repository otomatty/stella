-- 問5　修正　購入時点の値を直す
SELECT l.order_id, l.line_no, l.qty * p.price AS subtotal
FROM lines l
  JOIN products p
    ON l.code = p.code
WHERE l.code = 'A'
ORDER BY l.order_id, l.line_no;
