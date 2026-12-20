SELECT l.code, SUM(l.unit_price * l.qty) AS total
FROM lines l
GROUP BY l.code
ORDER BY l.code;
