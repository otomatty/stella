BEGIN;
INSERT INTO tags (tag_id, code, bin)
VALUES (20, '020', '南');
COMMIT;
SELECT bin, tag_id, code
FROM tags
WHERE tag_id = 20;
