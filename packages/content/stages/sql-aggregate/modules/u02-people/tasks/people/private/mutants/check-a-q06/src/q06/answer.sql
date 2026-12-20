SELECT COUNT(*) AS entries, COUNT(student_id) AS people
FROM entries
WHERE state = '受講';
