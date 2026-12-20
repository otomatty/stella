WITH
  d AS (
    SELECT
      order_id,
      COUNT(*) AS n,
      SUM(qty) AS units,
      SUM(unit_price * qty) AS subtotal
    FROM lines
    GROUP BY order_id
  )
SELECT
  COUNT(*) AS orders,
  COALESCE(SUM(d.n), 0) AS line_count,
  COALESCE(SUM(d.units), 0) AS units,
  COALESCE(SUM(d.subtotal), 0) AS total
FROM orders o
  JOIN d
    ON o.order_id = d.order_id
WHERE o.status = '支払済み'
  AND o.amount >= 3000
  AND o.paid_at >= TIMESTAMPTZ '2026-04-01 00:00+09'
  AND o.paid_at < TIMESTAMPTZ '2026-05-01 00:00+09';
