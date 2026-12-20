-- 問4　修正　空の行を数えない
SELECT c.customer_id, COUNT(*) AS orders
FROM customers c
  LEFT JOIN orders o
    ON o.customer_id = c.customer_id
GROUP BY c.customer_id
ORDER BY c.customer_id;
