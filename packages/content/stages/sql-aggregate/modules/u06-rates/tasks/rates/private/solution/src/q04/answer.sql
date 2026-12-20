SELECT ROUND(100.0 * COUNT(coupon) / NULLIF(COUNT(*), 0), 1) AS pct
FROM orders;
