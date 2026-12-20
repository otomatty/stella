SELECT order_id, coupon AS coupon_label
FROM orders
WHERE status = '支払済み'
ORDER BY order_id;
