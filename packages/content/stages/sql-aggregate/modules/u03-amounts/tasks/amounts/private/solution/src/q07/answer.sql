SELECT
  MIN(seconds) AS shortest,
  MAX(seconds) AS longest,
  ROUND(AVG(seconds), 1) AS mean
FROM lab
WHERE line = 'A';
