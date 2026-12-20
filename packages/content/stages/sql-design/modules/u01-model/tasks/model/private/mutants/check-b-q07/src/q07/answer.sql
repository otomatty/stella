SELECT o.checkout_id, c.item_id, c.name
FROM items_out o
  JOIN catalog c
    ON c.item_id = o.item_id
ORDER BY o.checkout_id;
