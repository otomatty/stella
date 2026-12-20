SELECT loan_id, due_on
FROM circulation
WHERE due_on >= DATE '2026-04-01'
  AND due_on < DATE '2026-05-01'
ORDER BY loan_id;
