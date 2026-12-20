-- 問3　修正　0を数えない
SELECT
  COUNT(*) AS entries,
  COUNT(
    CASE
      WHEN score >= 60 THEN 1
      ELSE 0
    END
  ) AS passed
FROM entries;
