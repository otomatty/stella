WITH
  both_lists AS (
    SELECT entry_id
    FROM old_list
    UNION ALL
    SELECT entry_id
    FROM new_list
  )
SELECT entry_id, COUNT(*) AS n
FROM both_lists
GROUP BY entry_id
ORDER BY entry_id;
