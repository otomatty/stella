SELECT slip_no, area, weight
FROM parcels
WHERE service = '速達'
  AND weight >= 500
  AND weight < 1000;
