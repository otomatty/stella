SELECT COUNT(*) AS active, COUNT(score) AS graded
FROM entries
WHERE state = '受講';
