SELECT l.code, SUM(p.price * l.qty) AS total
FROM lines l
  JOIN products p
    ON p.code = l.code
GROUP BY l.code
ORDER BY l.code;
