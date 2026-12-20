SELECT repair_id, priority
FROM queue
WHERE state = '待機'
ORDER BY priority ASC, repair_id;
