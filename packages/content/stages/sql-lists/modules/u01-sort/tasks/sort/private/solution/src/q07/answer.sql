SELECT repair_id, priority
FROM queue
WHERE state = '待機'
ORDER BY priority DESC, repair_id;
