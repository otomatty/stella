-- 2026-11-29 オーナー決定: ses の Claude 講座を再構成するため、古い内容と学習記録を捨てる。
-- 同じ lesson ID を別の内容で再利用するので、upsert の前に動画参照も含めて削除する。
-- deploy の migrate -> seed の順で一度だけ実行。stage・受講登録・割当・免除・修了証・監査ログは残す。
-- 外部キーは有効なまま。対象が空でも成功し、DDL / バインド / 一時表は使わない。
--
-- schema.ts と 0000..0104 の適用後の FK を照合。CASCADE の一覧:
-- submissions -> submission_files, submission_reviews, skill_evidence, ai_review_jobs,
--   ai_reviews, submission_checks, ai_review_overrides
-- sections -> content_units, lessons, tasks
-- lessons -> lesson_revisions, lesson_comments -> lesson_comment_mentions,
--   quizzes -> quiz_attempts, quiz_questions -> quiz_options, review_cards -> review_logs
-- tasks -> task_revisions, task_private, task_private_versions, task_fixed_starts,
--   task_fixed_start_uses, task_help_opens, task_progress, task_problem_results,
--   task_local_runs, variant_reviews, integration_events, task_problem_steps, task_refs
-- task_problem_steps / task_refs は lessons からも CASCADE (0092 / 0095)。
-- FK のない lesson_progress、submissions、通知等は親の ID を読める間に明示的に消す。
-- 日別・時間別の学習集計、育成メモ、ポイント台帳は講座別でないため残す。
-- resource_locks は短命な排他制御なので保持する。assignment / skills の共有定義も残す。
-- R2 の提出実体は submission_files の索引が消えた後、既存の孤児回収 cron が削除する。

-- JSON の単独 ID と配列の両方を調べる。壊れた JSON は読まず、ID を含まない通知は残す。
WITH target_sections AS (
  SELECT sections.id FROM sections JOIN stages ON stages.id = sections.stage_id
  WHERE stages.tenant_id = 'ses' AND stages.slug = 'claude-developer-foundations'
),
target_lessons AS (SELECT id FROM lessons WHERE section_id IN (SELECT id FROM target_sections)),
target_tasks AS (SELECT id FROM tasks WHERE section_id IN (SELECT id FROM target_sections)),
target_submissions AS (
  SELECT id FROM submissions
  WHERE task_id IN (SELECT id FROM target_tasks) OR lesson_id IN (SELECT id FROM target_lessons)
),
target_quizzes AS (SELECT id FROM quizzes WHERE lesson_id IN (SELECT id FROM target_lessons)),
target_comments AS (SELECT id FROM lesson_comments WHERE lesson_id IN (SELECT id FROM target_lessons))
DELETE FROM notifications
WHERE tenant_id = 'ses' AND EXISTS (
  SELECT 1 FROM json_each(CASE WHEN json_valid(payload) THEN payload ELSE '{}' END) AS ref
  WHERE (ref.key = 'lesson_id' AND ref.value IN (SELECT id FROM target_lessons))
     OR (ref.key = 'task_id' AND ref.value IN (SELECT id FROM target_tasks))
     OR (ref.key = 'submission_id' AND ref.value IN (SELECT id FROM target_submissions))
     OR (ref.key = 'quiz_id' AND ref.value IN (SELECT id FROM target_quizzes))
     OR (ref.key IN ('comment_id', 'thread_id') AND ref.value IN (SELECT id FROM target_comments))
     OR (ref.key = 'task_ids' AND EXISTS (
       SELECT 1 FROM json_each(CASE WHEN ref.type = 'array' THEN ref.value ELSE '[]' END) AS item
       WHERE item.value IN (SELECT id FROM target_tasks)
     ))
     OR (ref.key = 'submission_ids' AND EXISTS (
       SELECT 1 FROM json_each(CASE WHEN ref.type = 'array' THEN ref.value ELSE '[]' END) AS item
       WHERE item.value IN (SELECT id FROM target_submissions)
     ))
);
--> statement-breakpoint
-- コメント投稿の回数制限用の行は、コメントと同じ ID だが FK がない (0091)。
WITH target_sections AS (
  SELECT sections.id FROM sections JOIN stages ON stages.id = sections.stage_id
  WHERE stages.tenant_id = 'ses' AND stages.slug = 'claude-developer-foundations'
),
target_lessons AS (SELECT id FROM lessons WHERE section_id IN (SELECT id FROM target_sections))
DELETE FROM lesson_comment_posts
WHERE id IN (SELECT id FROM lesson_comments WHERE lesson_id IN (SELECT id FROM target_lessons));
--> statement-breakpoint
-- 課題合格へのリアクションは ref が課題 ID (0100 / lib/group-timeline.ts)。
WITH target_sections AS (
  SELECT sections.id FROM sections JOIN stages ON stages.id = sections.stage_id
  WHERE stages.tenant_id = 'ses' AND stages.slug = 'claude-developer-foundations'
),
target_tasks AS (SELECT id FROM tasks WHERE section_id IN (SELECT id FROM target_sections))
DELETE FROM group_activity_reactions
WHERE kind = 'task_pass' AND ref IN (SELECT id FROM target_tasks);
--> statement-breakpoint
-- 出題済みの類題は tasks の CASCADE。未出題は対象講座に固有の pattern だけ削除する。
-- 他講座と共有する pattern の予約には講座 ID がないため、その予約は残す。
WITH target_sections AS (
  SELECT sections.id FROM sections JOIN stages ON stages.id = sections.stage_id
  WHERE stages.tenant_id = 'ses' AND stages.slug = 'claude-developer-foundations'
)
DELETE FROM variant_reviews
WHERE tenant_id = 'ses' AND variant_task_id IS NULL
  AND pattern IN (SELECT pattern FROM tasks WHERE section_id IN (SELECT id FROM target_sections))
  AND NOT EXISTS (
    SELECT 1 FROM tasks JOIN sections ON sections.id = tasks.section_id
    JOIN stages ON stages.id = sections.stage_id
    WHERE stages.tenant_id = 'ses' AND tasks.pattern = variant_reviews.pattern
      AND sections.id NOT IN (SELECT id FROM target_sections)
  );
--> statement-breakpoint
-- submission_id に FK がない外部連携イベントも先に削除。stage だけのイベントは残す。
WITH target_sections AS (
  SELECT sections.id FROM sections JOIN stages ON stages.id = sections.stage_id
  WHERE stages.tenant_id = 'ses' AND stages.slug = 'claude-developer-foundations'
),
target_lessons AS (SELECT id FROM lessons WHERE section_id IN (SELECT id FROM target_sections)),
target_tasks AS (SELECT id FROM tasks WHERE section_id IN (SELECT id FROM target_sections)),
target_submissions AS (
  SELECT id FROM submissions
  WHERE task_id IN (SELECT id FROM target_tasks) OR lesson_id IN (SELECT id FROM target_lessons)
)
DELETE FROM integration_events WHERE submission_id IN (SELECT id FROM target_submissions);
--> statement-breakpoint
-- lesson_id が null の新形式課題も task_id で拾う。提出の子はすべて CASCADE。
-- 合格提出の DELETE trigger が作る失効イベントも、後の tasks 削除で CASCADE する。
WITH target_sections AS (
  SELECT sections.id FROM sections JOIN stages ON stages.id = sections.stage_id
  WHERE stages.tenant_id = 'ses' AND stages.slug = 'claude-developer-foundations'
),
target_lessons AS (SELECT id FROM lessons WHERE section_id IN (SELECT id FROM target_sections)),
target_tasks AS (SELECT id FROM tasks WHERE section_id IN (SELECT id FROM target_sections)),
target_submissions AS (
  SELECT id FROM submissions
  WHERE task_id IN (SELECT id FROM target_tasks) OR lesson_id IN (SELECT id FROM target_lessons)
)
DELETE FROM submissions WHERE id IN (SELECT id FROM target_submissions);
--> statement-breakpoint
WITH target_sections AS (
  SELECT sections.id FROM sections JOIN stages ON stages.id = sections.stage_id
  WHERE stages.tenant_id = 'ses' AND stages.slug = 'claude-developer-foundations'
),
target_lessons AS (SELECT id FROM lessons WHERE section_id IN (SELECT id FROM target_sections))
DELETE FROM lesson_progress WHERE lesson_id IN (SELECT id FROM target_lessons);
--> statement-breakpoint
-- 最後に教材を削除。古い video_path / video_scenes / video_issue も行ごと消える。
-- lesson / task / quiz の子は上記の CASCADE に任せる。
WITH target_sections AS (
  SELECT sections.id FROM sections JOIN stages ON stages.id = sections.stage_id
  WHERE stages.tenant_id = 'ses' AND stages.slug = 'claude-developer-foundations'
)
DELETE FROM sections WHERE id IN (SELECT id FROM target_sections);
