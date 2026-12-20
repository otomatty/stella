SELECT
  COUNT(DISTINCT o.order_id) AS orders,
  COUNT(*) AS line_count,
  COALESCE(SUM(l.qty), 0) AS units,
  COALESCE(SUM(o.amount), 0) AS total
FROM orders o
  JOIN lines l
    ON l.order_id = o.order_id
WHERE o.status = '支払済み'
  AND o.amount >= 3000
  AND o.paid_at >= TIMESTAMPTZ '2026-04-01 00:00+09'
  AND o.paid_at < TIMESTAMPTZ '2026-05-01 00:00+09';
