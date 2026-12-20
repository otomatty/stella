SELECT
  order_id,
  date_trunc('month', paid_at AT TIME ZONE 'Asia/Tokyo')::date AS month
FROM orders
WHERE paid_at IS NOT NULL
ORDER BY order_id;
