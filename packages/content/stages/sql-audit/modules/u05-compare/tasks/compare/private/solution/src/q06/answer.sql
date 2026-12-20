SELECT code, qty
FROM planned
EXCEPT ALL
SELECT code, qty
FROM shipped
ORDER BY code, qty;
