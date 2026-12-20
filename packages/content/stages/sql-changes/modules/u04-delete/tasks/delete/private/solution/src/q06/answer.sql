DELETE FROM drafts d
WHERE d.draft_id = 7
  AND d.state = '仮'
  AND NOT EXISTS (
    SELECT 1
    FROM notes n
    WHERE n.draft_id = d.draft_id
  )
RETURNING draft_id;
