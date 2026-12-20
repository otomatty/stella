WITH
  r AS (
    SELECT
      category,
      code,
      units,
      ROW_NUMBER() OVER (
        PARTITION BY category
        ORDER BY units DESC, code
      ) AS pos
    FROM ranking
  )
SELECT category, code, units
FROM r
WHERE pos <= 3
ORDER BY category, pos;
