SELECT o.order_id, COUNT(*) AS line_count, (COUNT(*) -1) * o.amount AS extra
FROM orders o
  JOIN lines l
    ON l.order_id = o.order_id
WHERE o.status = '支払済み'
  AND o.amount >= 3000
  AND o.paid_at >= TIMESTAMPTZ '2026-04-01 00:00+09'
  AND o.paid_at < TIMESTAMPTZ '2026-05-01 00:00+09'
GROUP BY o.order_id, o.amount
HAVING COUNT(*) > 1
ORDER BY o.order_id;
