-- 問5　修正　番号で同点が分かれないようにする
SELECT
  group_id,
  athlete_id,
  DENSE_RANK() OVER (
    PARTITION BY group_id
    ORDER BY points DESC, athlete_id
  ) AS place
FROM scores
ORDER BY group_id, place, athlete_id;
