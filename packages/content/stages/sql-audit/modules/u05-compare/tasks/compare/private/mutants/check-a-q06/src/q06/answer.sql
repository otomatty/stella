SELECT code, qty
FROM planned
EXCEPT
SELECT code, qty
FROM shipped
ORDER BY code, qty;
