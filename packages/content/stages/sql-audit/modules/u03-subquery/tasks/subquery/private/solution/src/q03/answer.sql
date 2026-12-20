SELECT order_id, amount
FROM orders
WHERE status = '支払済み'
  AND amount > (
    SELECT AVG(amount)
    FROM orders
    WHERE status = '支払済み'
  )
ORDER BY order_id;
