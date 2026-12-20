BEGIN;
UPDATE tariffs
SET current_fee = 500
WHERE service_id = 1
  AND current_fee = 400;
COMMIT;
SELECT s.shipment_id, s.applied_fee, t.current_fee, s.applied_fee * s.boxes AS total
FROM sent s
  JOIN tariffs t
    ON t.service_id = s.service_id
ORDER BY s.shipment_id;
