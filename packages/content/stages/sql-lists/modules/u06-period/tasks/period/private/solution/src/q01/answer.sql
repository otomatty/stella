SELECT slip_no, sent_on
FROM parcels
WHERE sent_on IS NOT NULL
ORDER BY sent_on, slip_no;
