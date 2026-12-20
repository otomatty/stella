SELECT b.branch_id, COUNT(DISTINCT l.loan_id) AS loans, COUNT(k.copy_id) AS books
FROM branches b
  LEFT JOIN loans l
    ON b.branch_id = l.branch_id
    AND l.state = '有効'
    AND l.loaned_on >= DATE '2026-04-01'
    AND l.loaned_on < DATE '2026-05-01'
  LEFT JOIN books k
    ON k.loan_id = l.loan_id
GROUP BY b.branch_id
ORDER BY b.branch_id;
