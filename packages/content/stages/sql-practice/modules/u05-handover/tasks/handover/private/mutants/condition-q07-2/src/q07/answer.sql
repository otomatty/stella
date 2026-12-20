WITH
  ranked AS (
    SELECT
      case_id,
      state,
      ROW_NUMBER() OVER (
        PARTITION BY case_id
        ORDER BY recorded_at DESC, log_id DESC
      ) AS pos
    FROM case_log
    WHERE state = '解決'
  )
SELECT w.window_id, w.name, COUNT(r.case_id) AS resolved
FROM windows w
  LEFT JOIN cases c
    ON c.window_id = w.window_id
    AND c.received_at >= TIMESTAMPTZ '2026-04-06 00:00+09'
    AND c.received_at < TIMESTAMPTZ '2026-04-13 00:00+09'
  LEFT JOIN ranked r
    ON r.case_id = c.case_id
    AND r.pos = 1
    AND r.state = '解決'
GROUP BY w.window_id, w.name
ORDER BY w.window_id;
