SELECT
  c.customer_id,
  COUNT(DISTINCT o.order_id) AS orders,
  COUNT(l.line_no) AS line_count,
  COALESCE(SUM(l.qty), 0) AS units
FROM customers c
  LEFT JOIN orders o
    ON o.customer_id = c.customer_id
    AND o.status = '支払済み'
    AND o.amount >= 3000
    AND o.paid_at >= TIMESTAMPTZ '2026-04-01 00:00+09'
    AND o.paid_at < TIMESTAMPTZ '2026-05-01 00:00+09'
  LEFT JOIN lines l
    ON l.order_id = o.order_id
GROUP BY c.customer_id
ORDER BY c.customer_id;
