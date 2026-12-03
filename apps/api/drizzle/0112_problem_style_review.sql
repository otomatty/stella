ALTER TABLE task_problem_results ADD COLUMN style_status TEXT;
--> statement-breakpoint
ALTER TABLE task_problem_results ADD COLUMN style_attempt_id TEXT;
--> statement-breakpoint
ALTER TABLE task_problem_results ADD COLUMN style_review_id TEXT REFERENCES ai_reviews(id) ON DELETE SET NULL;
--> statement-breakpoint
ALTER TABLE ai_reviews ADD COLUMN style_feedback TEXT;
--> statement-breakpoint
CREATE TABLE task_problem_style_attempts (
  id TEXT PRIMARY KEY REFERENCES submissions(id) ON DELETE CASCADE,
  user_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  task_id TEXT NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
  problem_id TEXT NOT NULL,
  content_hash TEXT NOT NULL,
  conditions TEXT NOT NULL DEFAULT '[]',
  findings TEXT NOT NULL DEFAULT '[]',
  status TEXT,
  review_id TEXT REFERENCES ai_reviews(id) ON DELETE SET NULL,
  override_reason TEXT,
  override_by TEXT,
  submitted_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE INDEX problem_style_attempts_problem_idx ON task_problem_style_attempts(user_id, task_id, problem_id, submitted_at);
--> statement-breakpoint
-- Keep the existing integration triggers and suppress provisional passes at their destination.
CREATE TRIGGER integration_skip_pending_style_pass BEFORE INSERT ON integration_events
WHEN NEW.type = 'problem_passed' AND EXISTS (
  SELECT 1 FROM task_problem_results r
  WHERE r.user_id = NEW.user_id AND r.task_id = NEW.task_id AND r.problem_id = NEW.problem_id
    AND r.style_status IN ('pending', 'fix')
)
BEGIN
  SELECT RAISE(IGNORE);
END;
--> statement-breakpoint
CREATE TRIGGER integration_revoke_style_pass AFTER UPDATE OF style_status ON task_problem_results
WHEN NEW.style_status IN ('pending', 'fix') AND OLD.style_status IS NOT 'pending' AND OLD.style_status IS NOT 'fix'
  AND OLD.first_passed_at > 0
  AND EXISTS (SELECT 1 FROM group_members m JOIN groups g ON g.id = m.group_id WHERE g.client_id IS NOT NULL AND m.profile_id = NEW.user_id)
BEGIN
  INSERT INTO integration_events(id, type, occurred_at, user_id, stage_id, task_id, source, problem_id, content_hash)
  SELECT lower(hex(randomblob(16))), 'problem_pass_revoked', NEW.updated_at, OLD.user_id, s.stage_id, OLD.task_id, OLD.source, OLD.problem_id, OLD.content_hash
  FROM tasks t JOIN sections s ON s.id = t.section_id WHERE t.id = OLD.task_id;
END;
--> statement-breakpoint
-- A renewed pass with the original date does not activate the existing update trigger.
CREATE TRIGGER integration_restore_style_pass AFTER UPDATE OF style_status ON task_problem_results
WHEN OLD.style_status IN ('pending', 'fix') AND coalesce(NEW.style_status, '') NOT IN ('pending', 'fix')
  AND NEW.first_passed_at = OLD.first_passed_at AND NEW.first_passed_at > 0
  AND NEW.content_hash = OLD.content_hash AND NEW.source = OLD.source
  AND NEW.problem_dependencies IS OLD.problem_dependencies
  AND EXISTS (SELECT 1 FROM group_members m JOIN groups g ON g.id = m.group_id WHERE g.client_id IS NOT NULL AND m.profile_id = NEW.user_id)
BEGIN
  INSERT INTO integration_events(id, type, occurred_at, user_id, stage_id, task_id, source, problem_id, content_hash, problem_dependencies)
  SELECT lower(hex(randomblob(16))), 'problem_passed', NEW.updated_at, NEW.user_id, s.stage_id, NEW.task_id, NEW.source, NEW.problem_id, NEW.content_hash, NEW.problem_dependencies
  FROM tasks t JOIN sections s ON s.id = t.section_id WHERE t.id = NEW.task_id;
END;
--> statement-breakpoint
-- The anchor submission (and its ai_reviews, by CASCADE) goes away with its attempt row, whichever
-- path removed it: task, stage or profile deletion. If the anchor was deleted first, this finds nothing.
CREATE TRIGGER problem_style_attempt_delete_anchor AFTER DELETE ON task_problem_style_attempts
BEGIN
  DELETE FROM submissions WHERE id = OLD.id AND submission_mode = 'style-review';
END;
