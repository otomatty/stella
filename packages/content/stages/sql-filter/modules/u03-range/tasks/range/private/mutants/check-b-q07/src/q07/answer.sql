SELECT area, pass_id
FROM passes
WHERE age >= 18
  AND age <= 25
  AND status = '確定';
