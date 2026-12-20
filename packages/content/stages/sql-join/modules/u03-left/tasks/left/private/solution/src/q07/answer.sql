SELECT
  a.author_id,
  a.name,
  COUNT(t.book_id) AS books,
  COALESCE(SUM(t.pages), 0) AS pages
FROM authors a
  LEFT JOIN titles t
    ON t.author_id = a.author_id
GROUP BY a.author_id, a.name
ORDER BY a.author_id;
