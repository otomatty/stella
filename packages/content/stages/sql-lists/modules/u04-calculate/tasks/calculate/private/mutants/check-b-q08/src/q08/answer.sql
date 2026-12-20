SELECT quote_id, total, ROUND(total::numeric / units, 0) AS unit_price
FROM quotes
ORDER BY quote_id;
