SELECT area, slot, boxes
FROM warehouses
WHERE area IN ('東', '西')
  AND slot LIKE 'A-%';
