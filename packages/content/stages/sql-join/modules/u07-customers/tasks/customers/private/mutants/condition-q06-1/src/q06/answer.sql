SELECT
  c.customer_id,
  c.name,
  COUNT(o.order_id) AS orders,
  COALESCE(SUM(o.amount), 0) AS total
FROM customers c
  LEFT JOIN orders o
    ON o.customer_id = c.customer_id
    AND o.status = '支払済み'
    AND o.amount >= 3000
    AND o.paid_at >= TIMESTAMPTZ '2026-04-01 00:00+09'
    AND o.paid_at < TIMESTAMPTZ '2026-05-01 00:00+09'
GROUP BY c.customer_id, c.name
HAVING SUM(o.amount) >= 6000
ORDER BY c.customer_id;
