SELECT session_id, room, format
FROM sessions
WHERE EXTRACT(MONTH FROM held_on) = 4 AND format <> '集合'
ORDER BY session_id;
