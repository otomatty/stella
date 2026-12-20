SELECT
  c.clinic_id,
  c.name,
  COUNT(v.consult_id) AS visits,
  COUNT(DISTINCT v.patient_id) AS people
FROM clinics c
  LEFT JOIN consults v
    ON v.clinic_id = c.clinic_id
    AND v.state = '完了'
    AND v.seen_on >= DATE '2026-04-01'
    AND v.seen_on < DATE '2026-05-01'
GROUP BY c.clinic_id, c.name
ORDER BY c.clinic_id;
