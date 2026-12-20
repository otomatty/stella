SELECT AVG(amount) AS mean
FROM orders
WHERE status = '支払済み';
