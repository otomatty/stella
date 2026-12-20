SELECT entry_id
FROM old_list
UNION ALL
SELECT entry_id
FROM new_list
ORDER BY entry_id;
