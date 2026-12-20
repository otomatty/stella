DELETE FROM cleanups
WHERE batch_id = 12
  AND state = '仮'
  AND rows_in_file = 0
RETURNING batch_id, rows_in_file;
