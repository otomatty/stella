SELECT
  athlete_id,
  points,
  ROW_NUMBER() OVER (
    ORDER BY points DESC, athlete_id
  ) AS pos
FROM scores
ORDER BY pos;
