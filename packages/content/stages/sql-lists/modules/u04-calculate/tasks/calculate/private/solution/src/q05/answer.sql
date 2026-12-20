SELECT shift_id, minutes::numeric / 60 AS hours
FROM shifts
ORDER BY shift_id;
