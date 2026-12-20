SELECT
  COUNT(*) AS orders,
  COUNT(
    CASE
      WHEN status = '支払済み' THEN 1
    END
  ) AS paid
FROM orders;
