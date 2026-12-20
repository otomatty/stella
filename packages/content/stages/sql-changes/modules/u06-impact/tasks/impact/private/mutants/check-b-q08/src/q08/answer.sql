BEGIN;
UPDATE campaign
SET state = '取消'
WHERE entry_id = 12
  AND state = '有効';
ROLLBACK;
SELECT store_id, COUNT(*) AS n, SUM(yen) AS total
FROM campaign
WHERE state = '有効'
GROUP BY store_id
ORDER BY store_id;
