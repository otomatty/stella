WITH
  r AS (
    SELECT
      group_id,
      athlete_id,
      points,
      ROW_NUMBER() OVER (
        PARTITION BY group_id
        ORDER BY points DESC, athlete_id
      ) AS pos
    FROM scores
  )
SELECT group_id, athlete_id, points
FROM r
WHERE pos = 1
ORDER BY group_id;
