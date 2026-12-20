SELECT c.contract_id, COUNT(*) AS stamps, (COUNT(*) -1) * c.fee AS extra
FROM contracts c
  JOIN stamps s
    ON s.contract_id = c.contract_id
GROUP BY c.contract_id, c.fee
HAVING COUNT(*) > 1
ORDER BY c.contract_id;
