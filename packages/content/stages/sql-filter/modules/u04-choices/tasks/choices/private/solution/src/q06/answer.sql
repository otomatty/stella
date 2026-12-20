SELECT area, slip_no
FROM parcels
WHERE NOT (
    area = '東'
    OR area = '西'
  )
  AND weight >= 500;
