-- 問4　修正　未払いを混ぜない
SELECT customer_id, order_id
FROM orders
WHERE status = '支払済み'
  OR amount >= 3000;
