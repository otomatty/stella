BEGIN;
UPDATE products
SET price = 1800
WHERE code = 'A'
  AND price = 1500;
COMMIT;
WITH
  t AS (
    SELECT
      date_trunc('month', o.paid_at AT TIME ZONE 'Asia/Tokyo')::date AS month,
      SUM(l.qty * l.unit_price) AS total
    FROM orders o
      JOIN lines l
        ON l.order_id = o.order_id
    WHERE o.status = '支払済み'
      AND o.amount >= 3000
    GROUP BY month
  ),
  report AS (
    SELECT m.month, COALESCE(t.total, 0) AS total
    FROM months m
      LEFT JOIN t
        ON t.month = m.month
  )
SELECT month, total, total - LAG(total) OVER ( ORDER BY month ) AS diff
FROM report
ORDER BY month;
