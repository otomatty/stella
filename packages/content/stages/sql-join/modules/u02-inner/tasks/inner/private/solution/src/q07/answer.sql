SELECT d.device_id, m.name, d.price
FROM devices d
  JOIN makers m
    ON d.maker_id = m.maker_id
WHERE d.price >= 2000
ORDER BY d.price DESC, d.device_id;
