-- 問5　修正　価格改定前の売上を直す
SELECT l.code, SUM(p.price * l.qty) AS total
FROM lines l
  JOIN products p
    ON p.code = l.code
GROUP BY l.code
ORDER BY l.code;
