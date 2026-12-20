BEGIN;
INSERT INTO tags (tag_id, code, bin)
VALUES (20, '020', '南');
ROLLBACK;
SELECT bin, tag_id, code
FROM tags
WHERE tag_id = 20;
