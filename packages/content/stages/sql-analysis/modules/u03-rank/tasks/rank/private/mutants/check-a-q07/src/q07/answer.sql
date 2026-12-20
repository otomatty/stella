WITH
  r AS (
    SELECT
      category,
      code,
      units,
      ROW_NUMBER() OVER (
        PARTITION BY category
        ORDER BY units DESC
      ) AS place
    FROM ranking
  )
SELECT category, code, units, place
FROM r
WHERE place <= 3
ORDER BY category, place, code;
