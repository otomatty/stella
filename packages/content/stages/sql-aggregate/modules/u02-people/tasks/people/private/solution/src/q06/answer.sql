SELECT COUNT(*) AS entries, COUNT(DISTINCT student_id) AS people
FROM entries
WHERE state = '受講';
