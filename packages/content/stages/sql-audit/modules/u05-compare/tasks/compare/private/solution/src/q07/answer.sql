SELECT user_id, kind
FROM issued
EXCEPT ALL
SELECT user_id, kind
FROM expected
ORDER BY user_id, kind;
