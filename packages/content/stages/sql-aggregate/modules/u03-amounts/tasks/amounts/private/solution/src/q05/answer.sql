SELECT COUNT(*) AS n, COALESCE(SUM(amount), 0) AS total
FROM orders
WHERE status = '支払済み'
  AND amount >= 7000;
