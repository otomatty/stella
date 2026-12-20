SELECT bike_id, station
FROM bikes
WHERE (
    station = '東'
    OR station = '西'
  )
  AND state = '空き';
