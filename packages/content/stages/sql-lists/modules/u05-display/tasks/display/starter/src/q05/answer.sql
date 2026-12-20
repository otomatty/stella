-- 問5　修正　未採点を区別する
SELECT
  entry_id,
  CASE
    WHEN COALESCE(score, 0) >= 60 THEN '合格'
    ELSE '再挑戦'
  END AS result
FROM entries
ORDER BY entry_id;
