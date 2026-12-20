WITH
  r AS (
    SELECT
      post_id,
      state,
      ROW_NUMBER() OVER (
        PARTITION BY post_id
        ORDER BY day DESC, review_id DESC
      ) AS pos
    FROM reviews
  )
SELECT COUNT(*) AS works, COUNT(DISTINCT p.user_id) AS people
FROM posts p
  JOIN r
    ON r.post_id = p.post_id
WHERE pos = 1
  AND r.state = '合格';
