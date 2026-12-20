WITH
  detail AS (
    SELECT order_id, SUM(unit_price * qty) AS goods
    FROM lines
    GROUP BY order_id
  )
SELECT order_id, goods
FROM detail
ORDER BY order_id;
