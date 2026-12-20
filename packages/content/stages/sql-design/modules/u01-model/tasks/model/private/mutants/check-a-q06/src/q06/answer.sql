SELECT h.contract_id, f.label, f.current_fee * h.seats AS total
FROM historic h
  JOIN fees f
    ON f.course_id = h.course_id
ORDER BY h.contract_id;
