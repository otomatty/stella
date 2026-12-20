SELECT o.order_id, c.name, o.amount
FROM customers c
  JOIN orders o
    ON o.customer_id = c.customer_id
WHERE o.status = '支払済み'
  AND o.amount >= 3000
  AND o.paid_at >= TIMESTAMPTZ '2026-04-01 00:00+09'
  AND o.paid_at < TIMESTAMPTZ '2026-05-01 00:00+09'
ORDER BY o.amount DESC, o.order_id;
