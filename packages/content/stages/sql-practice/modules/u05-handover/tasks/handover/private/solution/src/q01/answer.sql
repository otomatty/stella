SELECT session_id, room, format
FROM sessions s
WHERE s.held_on >= DATE '2026-04-01'
  AND s.held_on < DATE '2026-05-01'
  AND format <> '集合'
ORDER BY session_id;
