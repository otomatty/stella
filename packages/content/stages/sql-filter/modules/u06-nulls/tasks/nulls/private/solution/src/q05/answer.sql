SELECT code, note
FROM items
WHERE note IS NOT NULL
  AND note <> '';
