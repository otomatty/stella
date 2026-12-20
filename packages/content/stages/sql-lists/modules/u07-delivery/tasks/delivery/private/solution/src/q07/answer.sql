SELECT job_no, charge
FROM repairs_log
WHERE state = '完了'
  AND charge >= 2000
  AND done_at >= TIMESTAMPTZ '2026-04-01 00:00+09'
  AND done_at < TIMESTAMPTZ '2026-05-01 00:00+09'
ORDER BY charge DESC, job_no;
