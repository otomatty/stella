CREATE VIEW historical AS
SELECT order_id, SUM(unit_price) AS total
FROM lines
GROUP BY order_id;
