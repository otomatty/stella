SELECT
  entry_id,
  CASE
    WHEN score IS NULL THEN '未採点'
    WHEN score >= 60 THEN '合格'
    ELSE '再挑戦'
  END AS result
FROM entries
ORDER BY entry_id;
