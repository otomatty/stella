SELECT h.contract_id, f.label, h.agreed * h.seats AS total
FROM historic h
  JOIN fees f
    ON f.course_id = h.course_id
ORDER BY h.contract_id;
