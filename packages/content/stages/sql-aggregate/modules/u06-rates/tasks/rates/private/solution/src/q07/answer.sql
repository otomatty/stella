SELECT
  COUNT(*) AS sent,
  COUNT(answer) AS replies,
  ROUND(100.0 * COUNT(answer) / NULLIF(COUNT(*), 0), 1) AS pct
FROM survey
WHERE category = '春';
