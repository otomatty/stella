-- 問4　修正　同額の別注文を戻す
SELECT c.customer_id, SUM(DISTINCT o.amount) AS total
FROM customers c
  JOIN orders o
    ON o.customer_id = c.customer_id
WHERE o.status = '支払済み'
  AND o.amount >= 3000
  AND o.paid_at >= TIMESTAMPTZ '2026-04-01 00:00+09'
  AND o.paid_at < TIMESTAMPTZ '2026-05-01 00:00+09'
GROUP BY c.customer_id
ORDER BY c.customer_id;
