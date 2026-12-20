CREATE VIEW sales_by_customer AS
SELECT customer_id, COUNT(*) AS orders, SUM(amount) AS total
FROM orders
WHERE status = '支払済み'
GROUP BY customer_id;
