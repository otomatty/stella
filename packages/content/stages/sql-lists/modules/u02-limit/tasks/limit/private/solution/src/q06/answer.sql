SELECT reading_id, level
FROM readings
WHERE zone = '北'
ORDER BY level DESC, reading_id
LIMIT 3;
