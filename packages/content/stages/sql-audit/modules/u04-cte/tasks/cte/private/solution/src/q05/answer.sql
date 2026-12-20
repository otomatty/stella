WITH
  detail AS (
    SELECT order_id, SUM(unit_price * qty) AS goods
    FROM lines
    GROUP BY order_id
  )
SELECT
  COALESCE(SUM(d.goods), 0) AS goods,
  COALESCE(SUM(o.shipping), 0) AS fees,
  COALESCE(SUM(d.goods + o.shipping), 0) AS billed
FROM orders o
  JOIN detail d
    ON o.order_id = d.order_id
WHERE o.status = '支払済み'
  AND o.amount >= 3000
  AND o.paid_at >= TIMESTAMPTZ '2026-04-01 00:00+09'
  AND o.paid_at < TIMESTAMPTZ '2026-05-01 00:00+09';
