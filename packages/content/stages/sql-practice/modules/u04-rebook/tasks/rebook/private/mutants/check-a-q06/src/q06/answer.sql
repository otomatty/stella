BEGIN;
ALTER TABLE bookings
ADD COLUMN channel text NOT NULL DEFAULT 'Web';
COMMIT;
SELECT COUNT(*) AS active
FROM bookings
WHERE state = '有効';
