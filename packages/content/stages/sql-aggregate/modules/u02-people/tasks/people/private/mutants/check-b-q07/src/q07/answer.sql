SELECT COUNT(*) AS visits, COUNT(user_id) AS people
FROM gym
WHERE room = 'ジム';
