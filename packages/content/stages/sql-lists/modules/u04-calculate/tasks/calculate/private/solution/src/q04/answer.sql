SELECT slip_no, (fee - 100) * 2 AS estimate
FROM parcels
ORDER BY slip_no;
