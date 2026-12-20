SELECT o.order_id, o.amount
FROM orders o
WHERE EXISTS (
    SELECT 1
    FROM lines l
    WHERE l.order_id = o.order_id
      AND l.code = 'A'
  )
ORDER BY o.order_id;
