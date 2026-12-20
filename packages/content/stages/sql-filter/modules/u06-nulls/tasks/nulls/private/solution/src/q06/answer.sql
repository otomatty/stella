SELECT entry_id, phone
FROM entries
WHERE state = '受講'
  AND phone IS NOT NULL
  AND phone <> '';
