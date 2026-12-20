SELECT DISTINCT user_id, name
FROM payments
WHERE state = '確定'
ORDER BY user_id;
