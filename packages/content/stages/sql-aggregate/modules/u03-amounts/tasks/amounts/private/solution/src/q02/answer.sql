SELECT SUM(amount) AS total, MIN(amount) AS lowest, MAX(amount) AS highest
FROM orders
WHERE status = '支払済み';
