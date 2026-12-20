SELECT o.order_id, l.line_no, p.name
FROM orders o
  JOIN lines l
    ON l.order_id = o.order_id
  JOIN products p
    ON p.code = l.code
WHERE o.status = '支払済み'
  AND o.amount >= 3000
  AND o.paid_at >= TIMESTAMPTZ '2026-04-01 00:00+09'
  AND o.paid_at < TIMESTAMPTZ '2026-05-01 00:00+09'
ORDER BY o.order_id, l.line_no;
