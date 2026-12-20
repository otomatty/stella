CREATE VIEW free_cars AS
SELECT car_id, model
FROM cars
WHERE state = '空き';
