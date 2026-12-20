SELECT quote_id, total, ROUND(total::numeric / units, 1) AS unit_price
FROM quotes
ORDER BY quote_id;
