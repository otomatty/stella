SELECT COUNT(*) AS visits, COUNT(DISTINCT user_id) AS people
FROM gym
WHERE room = 'ジム';
