SELECT c.room, c.class_id, e.entry_id, e.name
FROM classes c
  JOIN signups e
    ON e.class_id = c.class_id
WHERE c.held_on >= DATE '2026-04-01'
  AND c.held_on < DATE '2026-05-01'
  AND e.state = '確定'
ORDER BY c.held_on, c.class_id, e.entry_id;
