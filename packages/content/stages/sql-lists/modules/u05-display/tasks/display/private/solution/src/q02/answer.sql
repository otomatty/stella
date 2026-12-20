SELECT
  order_id,
  CASE
    WHEN amount >= 3000 THEN '対象'
    ELSE '対象外'
  END AS label
FROM orders
ORDER BY order_id;
