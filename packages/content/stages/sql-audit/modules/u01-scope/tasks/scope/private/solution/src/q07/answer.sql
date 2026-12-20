SELECT COUNT(*) AS bills, COALESCE(SUM(goods + fee), 0) AS total
FROM invoices
WHERE paid_on >= DATE '2026-04-01'
  AND paid_on < DATE '2026-05-01';
