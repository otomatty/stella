SELECT claim_no, yen
FROM claims
WHERE state = '承認'
  AND yen >= 5000;
