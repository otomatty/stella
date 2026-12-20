SELECT entry_id
FROM old_list
EXCEPT ALL
SELECT entry_id
FROM new_list
ORDER BY entry_id;
