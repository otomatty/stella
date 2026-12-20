SELECT loan_id, title
FROM circulation
WHERE genre IN ('自然', '旅行')
  AND title LIKE '%空%';
