SELECT entry_id, COUNT(*) AS n
FROM old_list
GROUP BY entry_id
ORDER BY entry_id;
