SELECT order_id, ordered_on, (paid_at AT TIME ZONE 'Asia/Tokyo')::date AS paid_on
FROM orders
WHERE ordered_on <> (paid_at AT TIME ZONE 'Asia/Tokyo')::date
ORDER BY order_id;
