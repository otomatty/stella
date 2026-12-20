CREATE INDEX orders_status_paid ON orders (status, paid_at);
EXPLAIN
SELECT order_id, paid_at
FROM orders
WHERE status = '支払済み'
  AND paid_at >= TIMESTAMPTZ '2026-04-01 00:00+09'
  AND paid_at < TIMESTAMPTZ '2026-05-01 00:00+09'
ORDER BY paid_at, order_id;
SELECT order_id, paid_at
FROM orders
WHERE status = '支払済み'
  AND paid_at >= TIMESTAMPTZ '2026-04-01 00:00+09'
  AND paid_at < TIMESTAMPTZ '2026-05-01 00:00+09'
ORDER BY paid_at, order_id;
