SELECT COUNT(*) AS n
FROM receipts
WHERE receipt_id = 14
  AND counter = '東'
  AND yen = 2500
  AND state = '確定';
