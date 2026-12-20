SELECT
  e.event_id,
  COUNT(DISTINCT s.buyer_id) AS people,
  COUNT(DISTINCT s.sale_id) AS payments,
  COUNT(t.ticket_id) AS tickets
FROM events e
  LEFT JOIN sales s
    ON s.event_id = e.event_id
    AND s.state = '有効'
    AND s.paid_on >= DATE '2026-04-01'
    AND s.paid_on < DATE '2026-05-01'
  LEFT JOIN tickets t
    ON t.sale_id = s.sale_id
GROUP BY e.event_id
ORDER BY e.event_id;
