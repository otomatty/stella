SELECT code, COALESCE(note, '記載なし') AS memo
FROM items
ORDER BY code;
