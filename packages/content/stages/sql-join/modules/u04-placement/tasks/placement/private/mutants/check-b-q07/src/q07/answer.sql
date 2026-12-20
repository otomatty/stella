SELECT c.club_id, c.name, COUNT(a.form_id) AS accepted
FROM clubs c
  LEFT JOIN applications a
    ON a.club_id = c.club_id
    WHERE a.state = '承認' AND c.active = 1
GROUP BY c.club_id, c.name
ORDER BY c.club_id;
