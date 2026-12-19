-- 教材の差し替えは migrate の後の seed で行う。この時点で存在する開発ラボGの
-- 章別課題だけを対象にし、最初に版が変わった時の合格を一度だけ引き継ぐ。
-- content_hash、解答、日時は受講者が実際に提出した版のまま残す。
ALTER TABLE task_problem_results ADD COLUMN credit_hash TEXT;
--> statement-breakpoint
ALTER TABLE task_problem_results ADD COLUMN credit_from_id TEXT;
--> statement-breakpoint
CREATE TABLE devlab_pending_revisions (
  task_id TEXT PRIMARY KEY REFERENCES tasks(id) ON DELETE CASCADE,
  before_hash TEXT NOT NULL
);
--> statement-breakpoint
INSERT INTO devlab_pending_revisions (task_id, before_hash)
SELECT id, content_hash FROM tasks
WHERE active = 1 AND variant_of IS NULL AND (
  id = 'devlab-ts-ch00/u00-setup/q01'
  OR id GLOB 'devlab-ts-ch0[1-9]/u[0-9][0-9]-*/q[0-9][0-9]'
  OR id GLOB 'devlab-ts-ch0[1-9]/u100-extra/extra'
);
--> statement-breakpoint
-- 旧06章の1件を20件に展開するとき、新たな合格の通知を19回送らない。
DROP TRIGGER integration_problem_passed_insert;
--> statement-breakpoint
CREATE TRIGGER integration_problem_passed_insert AFTER INSERT ON task_problem_results
WHEN NEW.credit_hash IS NULL AND EXISTS (
  SELECT 1 FROM group_members m JOIN groups g ON g.id = m.group_id
  WHERE g.client_id IS NOT NULL AND m.profile_id = NEW.user_id
)
BEGIN
INSERT OR IGNORE INTO integration_events(id,type,occurred_at,user_id,stage_id,task_id,source,problem_id,content_hash,problem_dependencies)
SELECT json_array('problem',NEW.user_id,NEW.task_id,NEW.problem_id,NEW.content_hash,NEW.source,NEW.first_passed_at,(SELECT coalesce(max(seq),0)+1 FROM integration_events)),
  'problem_passed',NEW.first_passed_at,NEW.user_id,u.stage_id,t.id,NEW.source,NEW.problem_id,NEW.content_hash,NEW.problem_dependencies
FROM tasks t JOIN sections u ON u.id=t.section_id WHERE t.id=NEW.task_id;
END;
--> statement-breakpoint
CREATE TRIGGER devlab_transfer_problem_credits AFTER UPDATE OF content_hash ON tasks
WHEN NEW.content_hash <> OLD.content_hash AND EXISTS (
  SELECT 1 FROM devlab_pending_revisions WHERE task_id = OLD.id AND before_hash = OLD.content_hash
)
BEGIN
  -- 06章の旧ドリルは全20問に合格したときにだけ提出できた。問1に元の記録を残し、
  -- 問2〜20では提出済みの事実だけを参照する。応用問題は別の合格が必要。
  INSERT INTO task_problem_results (
    user_id, task_id, problem_id, content_hash, credit_hash, credit_from_id,
    path, code, sha256, attempts, source, manual_reason, manual_by, manual_at,
    first_passed_at, updated_at
  )
  SELECT r.user_id, r.task_id, json_extract(n.value, '$.id'), r.content_hash, NEW.content_hash, r.problem_id,
    '', '', '', 0, r.source, r.manual_reason, r.manual_by, r.manual_at, r.first_passed_at, r.updated_at
  FROM task_problem_results r, json_each(NEW.definition, '$.problems') n
  WHERE r.task_id = NEW.id AND NEW.id GLOB 'devlab-ts-ch06/*/q??'
    AND r.problem_id = json_extract(OLD.definition, '$.problems[0].id') AND r.problem_id GLOB 'q??-*-drill'
    AND r.first_passed_at > 0 AND coalesce(r.style_status, '') NOT IN ('pending', 'fix')
    AND n.key BETWEEN 1 AND 19
    AND json_extract(n.value, '$.id') GLOB printf('%s-%02d-*', substr(r.problem_id, 1, 3), n.key + 1)
  ON CONFLICT (user_id, task_id, problem_id) DO NOTHING;

  -- 問題名の変更は同じQ・問番号で対応付ける。導入、応用、総合、発展は同じIDだけ。
  -- 番号順と学習順が違った旧章でも、別の問に振り替えない。
  -- 新旧の対応表は課題ごとに一度だけ展開する。提出の件数だけ JSON を読み直さない。
  UPDATE task_problem_results
  SET credit_hash = NEW.content_hash, credit_from_id = problem_id, problem_id = pairs.new_id
  FROM (
    SELECT DISTINCT o.old_id, n.new_id
    FROM (SELECT key AS pos, json_extract(value, '$.id') AS old_id
          FROM json_each(OLD.definition, '$.problems')) o
    JOIN (SELECT key AS pos, json_extract(value, '$.id') AS new_id
          FROM json_each(NEW.definition, '$.problems')) n
      ON o.old_id = n.new_id
      OR (o.old_id GLOB 'q[0-9][0-9]-[0-9][0-9]-*'
          AND substr(o.old_id, 1, 7) = substr(n.new_id, 1, 7))
      OR (NEW.id GLOB 'devlab-ts-ch06/*/q??' AND o.pos = 0 AND o.old_id GLOB 'q??-*-drill'
          AND n.pos = 0 AND n.new_id GLOB substr(o.old_id, 1, 3) || '-01-*')
  ) AS pairs
  WHERE task_id = NEW.id AND problem_id = pairs.old_id
    AND first_passed_at > 0 AND coalesce(style_status, '') NOT IN ('pending', 'fix')
    AND NOT EXISTS (
      SELECT 1 FROM task_problem_results dest
      WHERE dest.user_id = task_problem_results.user_id AND dest.task_id = NEW.id
        AND dest.problem_id = pairs.new_id AND dest.problem_id <> task_problem_results.problem_id
    );

  DELETE FROM devlab_pending_revisions WHERE task_id = OLD.id;
END;
