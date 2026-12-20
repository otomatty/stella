SELECT log_id, result, recorded_at
FROM attendance
WHERE booking_id = 201
ORDER BY recorded_at DESC, log_id DESC;
