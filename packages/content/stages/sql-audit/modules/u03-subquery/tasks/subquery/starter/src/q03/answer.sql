-- 問3　修正　平均の対象を合わせる
SELECT order_id, amount
FROM orders
WHERE status = '支払済み'
  AND amount > (
    SELECT AVG(amount)
    FROM orders
  )
ORDER BY order_id;
