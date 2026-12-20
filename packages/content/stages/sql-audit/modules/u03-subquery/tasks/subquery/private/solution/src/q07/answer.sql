SELECT p.pet_id, p.name
FROM pets p
WHERE NOT EXISTS (
    SELECT 1
    FROM shots s
    WHERE s.pet_id = p.pet_id
      AND s.kind = 'A'
  )
ORDER BY p.pet_id;
