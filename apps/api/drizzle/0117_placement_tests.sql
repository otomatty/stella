CREATE TABLE placement_tests (
  stage_id TEXT PRIMARY KEY NOT NULL REFERENCES stages(id) ON DELETE CASCADE,
  pass_rate REAL NOT NULL CHECK (pass_rate BETWEEN 0 AND 1),
  problems TEXT NOT NULL,
  content_hash TEXT NOT NULL,
  updated_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE placement_questions (
  id TEXT PRIMARY KEY NOT NULL,
  stage_id TEXT NOT NULL REFERENCES placement_tests(stage_id) ON DELETE CASCADE,
  "order" INTEGER NOT NULL,
  kind TEXT NOT NULL,
  prompt TEXT NOT NULL,
  body TEXT NOT NULL,
  points INTEGER NOT NULL
);
--> statement-breakpoint
CREATE INDEX placement_questions_stage_idx ON placement_questions (stage_id, "order");
--> statement-breakpoint
CREATE TABLE placement_options (
  id TEXT PRIMARY KEY NOT NULL,
  question_id TEXT NOT NULL REFERENCES placement_questions(id) ON DELETE CASCADE,
  label TEXT NOT NULL,
  is_correct INTEGER NOT NULL,
  "order" INTEGER NOT NULL
);
--> statement-breakpoint
CREATE INDEX placement_options_question_idx ON placement_options (question_id, "order");
--> statement-breakpoint
CREATE TABLE placement_attempts (
  id TEXT PRIMARY KEY NOT NULL,
  user_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  stage_id TEXT NOT NULL REFERENCES stages(id) ON DELETE CASCADE,
  status TEXT NOT NULL CHECK (status IN ('code', 'passed', 'failed')),
  quiz_score INTEGER NOT NULL,
  quiz_max INTEGER NOT NULL,
  quiz_answers TEXT NOT NULL,
  passed_problems TEXT NOT NULL DEFAULT '[]',
  started_at INTEGER NOT NULL,
  finished_at INTEGER
);
--> statement-breakpoint
CREATE INDEX placement_attempts_user_stage_idx ON placement_attempts (user_id, stage_id, started_at DESC);
--> statement-breakpoint
CREATE UNIQUE INDEX placement_attempts_active_uq ON placement_attempts (user_id, stage_id) WHERE status = 'code';
