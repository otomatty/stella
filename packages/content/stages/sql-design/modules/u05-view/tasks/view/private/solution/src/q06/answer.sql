CREATE VIEW historical AS
SELECT order_id, SUM(unit_price * qty) AS total
FROM lines
GROUP BY order_id;
