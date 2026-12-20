SELECT COUNT(*) AS active, COUNT(*) AS graded
FROM entries
WHERE state = '受講';
