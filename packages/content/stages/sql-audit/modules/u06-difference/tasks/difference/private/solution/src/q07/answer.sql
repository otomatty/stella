SELECT
  c.customer_id,
  c.name,
  COUNT(DISTINCT o.order_id) AS orders,
  COALESCE(SUM(l.qty), 0) AS units,
  COALESCE(SUM(l.qty * l.unit_price), 0) AS total
FROM customers c
  LEFT JOIN orders o
    ON o.customer_id = c.customer_id
    AND o.status = '支払済み'
    AND o.amount >= 3000
    AND o.paid_at >= TIMESTAMPTZ '2026-04-01 00:00+09'
    AND o.paid_at < TIMESTAMPTZ '2026-05-01 00:00+09'
  LEFT JOIN lines l
    ON l.order_id = o.order_id
GROUP BY c.customer_id, c.name
ORDER BY c.customer_id;
