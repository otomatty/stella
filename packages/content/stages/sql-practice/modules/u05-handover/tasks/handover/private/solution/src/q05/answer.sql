CREATE VIEW reception AS
SELECT session_id, booking_id, student_id
FROM bookings
WHERE state = '有効';
