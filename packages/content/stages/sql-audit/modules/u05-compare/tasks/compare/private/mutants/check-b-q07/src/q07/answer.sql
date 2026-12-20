SELECT user_id, kind
FROM issued
EXCEPT
SELECT user_id, kind
FROM expected
ORDER BY user_id, kind;
