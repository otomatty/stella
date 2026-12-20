WITH
  r AS (
    SELECT
      division,
      runner_id,
      seconds,
      DENSE_RANK() OVER (
        PARTITION BY division
        ORDER BY seconds
      ) AS place
    FROM runs
  )
SELECT division, runner_id, seconds, place
FROM r
WHERE place <= 2
ORDER BY division, place, runner_id;
