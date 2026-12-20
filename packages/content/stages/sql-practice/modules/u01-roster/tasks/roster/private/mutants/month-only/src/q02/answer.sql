SELECT session_id, room, held_on
FROM sessions
WHERE EXTRACT(MONTH FROM held_on) = 4
ORDER BY held_on, session_id;
