SELECT
  group_id,
  athlete_id,
  RANK() OVER (
    PARTITION BY group_id
    ORDER BY points DESC
  ) AS place
FROM scores
ORDER BY group_id, place, athlete_id;
