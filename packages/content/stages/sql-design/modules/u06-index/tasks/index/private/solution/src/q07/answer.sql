CREATE INDEX sensor_day ON measures (sensor_id, measured_on DESC, reading_id);
EXPLAIN
SELECT reading_id, measured_on, val
FROM measures
WHERE sensor_id = 4
ORDER BY measured_on DESC, reading_id;
SELECT reading_id, measured_on, val
FROM measures
WHERE sensor_id = 4
ORDER BY measured_on DESC, reading_id;
