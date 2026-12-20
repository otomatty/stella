SELECT slip_no, area
FROM parcels
WHERE (
    area = '東'
    OR area = '西'
  )
  AND service = '速達';
