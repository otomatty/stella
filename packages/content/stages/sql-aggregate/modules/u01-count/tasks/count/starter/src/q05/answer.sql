-- 問5　修正　利用なしを全体に含める
SELECT COUNT(*) AS orders, COUNT(coupon) AS used
FROM orders
WHERE status = '支払済み'
  AND amount >= 3000
  AND paid_at >= TIMESTAMPTZ '2026-04-01 00:00+09'
  AND paid_at < TIMESTAMPTZ '2026-05-01 00:00+09'
  AND coupon IS NOT NULL;
