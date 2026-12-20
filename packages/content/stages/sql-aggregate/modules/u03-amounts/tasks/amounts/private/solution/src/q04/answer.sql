SELECT COUNT(score) AS graded, ROUND(AVG(score), 1) AS mean
FROM entries;
