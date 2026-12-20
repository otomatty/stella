SELECT
  code,
  CASE
    WHEN stock IS NULL THEN '未確認'
    WHEN stock = 0 THEN '品切れ'
    ELSE 'あり'
  END AS label
FROM items
ORDER BY code;
