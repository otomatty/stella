WITH
  d AS (
    SELECT COUNT(*) AS n, COALESCE(SUM(premium), 0) AS total
    FROM policies
    WHERE status = '有効'
  ),
  m AS (
    SELECT COUNT(*) AS n, COUNT(DISTINCT person_id) AS people
    FROM policies p
      JOIN members_log l
        ON l.policy_id = p.policy_id
    WHERE p.status = '有効'
  )
SELECT d.n AS policies, m.n AS entries, m.people, d.total
FROM d
  JOIN m
    ON 1 = 1;
