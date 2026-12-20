-- 問5　修正　上限を1円見直す
SELECT order_id, amount
FROM orders
WHERE status = '支払済み'
  AND amount >= 3000
  AND amount <= 5000;
