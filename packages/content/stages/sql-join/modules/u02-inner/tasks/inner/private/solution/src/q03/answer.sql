SELECT c.name, o.amount, o.order_id
FROM customers c
  JOIN orders o
    ON o.customer_id = c.customer_id
WHERE o.status = '支払済み'
ORDER BY o.order_id;
