SELECT session_id, room, held_on
FROM sessions s
WHERE s.held_on >= DATE '2026-04-01'
  AND s.held_on < DATE '2026-05-01'
ORDER BY held_on, session_id;
