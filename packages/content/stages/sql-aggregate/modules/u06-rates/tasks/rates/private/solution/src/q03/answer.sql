SELECT
  COUNT(*) AS entries,
  COUNT(
    CASE
      WHEN score >= 60 THEN 1
    END
  ) AS passed
FROM entries;
