SELECT o.order_id, o.amount, SUM(l.qty * l.unit_price) AS subtotal
FROM orders o
  JOIN lines l
    ON l.order_id = o.order_id
WHERE o.status = '支払済み'
  AND o.amount >= 3000
  AND o.paid_at >= TIMESTAMPTZ '2026-04-01 00:00+09'
  AND o.paid_at < TIMESTAMPTZ '2026-05-01 00:00+09'
GROUP BY o.order_id, o.amount
ORDER BY o.order_id;
