-- 問4　修正　日付の取り違えを調べる
SELECT COUNT(*) AS orders, COALESCE(SUM(amount), 0) AS total
FROM orders
WHERE status = '支払済み'
  AND amount >= 3000
  AND ordered_on >= DATE '2026-04-01'
  AND ordered_on < DATE '2026-05-01';
