DELETE FROM cleanups
WHERE batch_id = 12
  AND state = '仮'
RETURNING batch_id, rows_in_file;
