-- 問4　修正　条件の置き場所
SELECT c.customer_id, COALESCE(SUM(o.amount), 0) AS total
FROM customers c
  LEFT JOIN orders o
    ON o.customer_id = c.customer_id
WHERE o.status = '支払済み'
GROUP BY c.customer_id
ORDER BY c.customer_id;
