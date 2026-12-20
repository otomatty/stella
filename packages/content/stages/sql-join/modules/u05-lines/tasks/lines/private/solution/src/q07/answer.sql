SELECT
  k.kit_id,
  k.name,
  COALESCE(SUM(p.qty), 0) AS units,
  COALESCE(SUM(p.cost * p.qty), 0) AS total
FROM kits k
  LEFT JOIN parts p
    ON p.kit_id = k.kit_id
GROUP BY k.kit_id, k.name
ORDER BY k.kit_id;
