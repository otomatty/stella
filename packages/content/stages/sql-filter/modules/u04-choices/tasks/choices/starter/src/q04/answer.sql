-- 問4　修正　両地域に同じ条件をかける
SELECT slip_no, area
FROM parcels
WHERE area = '東'
  OR area = '西'
  AND service = '速達';
