SELECT visit_id, (seen_at AT TIME ZONE 'Asia/Tokyo')::date AS local_day
FROM visits
ORDER BY visit_id;
