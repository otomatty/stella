-- 問5　修正　月末の端数秒を含める
SELECT visit_id, member_id
FROM visits
WHERE seen_at >= TIMESTAMPTZ '2026-04-01 00:00+09'
  AND seen_at <= TIMESTAMPTZ '2026-04-30 23:59:59+09'
ORDER BY visit_id;
