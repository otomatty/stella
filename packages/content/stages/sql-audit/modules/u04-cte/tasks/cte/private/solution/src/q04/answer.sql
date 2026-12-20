WITH
  detail AS (
    SELECT order_id, SUM(unit_price * qty) AS goods
    FROM lines
    GROUP BY order_id
  )
SELECT o.order_id, d.goods + o.shipping AS billed
FROM orders o
  JOIN detail d
    ON o.order_id = d.order_id
ORDER BY o.order_id;
