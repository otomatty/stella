SELECT
  meter_id,
  CASE
    WHEN used IS NULL THEN '未使用'
    WHEN used = 0 THEN '未使用'
    ELSE '使用あり'
  END AS label
FROM meters
ORDER BY meter_id;
