SELECT
  ROUND(
    100.0 * COUNT(
      CASE
        WHEN score >= 60 THEN 1
      END
    ) / NULLIF(COUNT(score), 0),
    1
  ) AS pct
FROM entries
WHERE state = '受講';
