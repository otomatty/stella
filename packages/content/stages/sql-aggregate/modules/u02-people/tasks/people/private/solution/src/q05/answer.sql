SELECT COUNT(*) AS payments, COUNT(DISTINCT user_id) AS people
FROM payments
WHERE state = '確定';
