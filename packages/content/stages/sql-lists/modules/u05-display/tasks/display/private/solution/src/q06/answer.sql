SELECT order_id, COALESCE(coupon, '利用なし') AS coupon_label
FROM orders
WHERE status = '支払済み'
ORDER BY order_id;
