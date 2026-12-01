ALTER TABLE quiz_questions ADD COLUMN material_lesson_ids text NOT NULL DEFAULT '[]';
--> statement-breakpoint
ALTER TABLE review_cards ADD COLUMN lapses integer NOT NULL DEFAULT 0;
--> statement-breakpoint
ALTER TABLE review_cards ADD COLUMN last_lapse_at integer;
--> statement-breakpoint
ALTER TABLE review_cards ADD COLUMN recent_outcomes text NOT NULL DEFAULT '';
--> statement-breakpoint
ALTER TABLE review_cards ADD COLUMN streak_days integer NOT NULL DEFAULT 0;
--> statement-breakpoint
ALTER TABLE review_cards ADD COLUMN last_correct_date text;
--> statement-breakpoint
ALTER TABLE review_cards ADD COLUMN training_since integer;
--> statement-breakpoint
ALTER TABLE review_cards ADD COLUMN mastered_at integer;
--> statement-breakpoint
ALTER TABLE review_logs ADD COLUMN source text NOT NULL DEFAULT 'daily'
  CHECK (source IN ('daily', 'training', 'retry', 'relearn'));
--> statement-breakpoint
WITH wrong_answers AS (
  SELECT user_id, question_id, answered_at
  FROM review_logs
  WHERE correct = 0
  UNION ALL
  SELECT r.user_id, r.question_id, a.submitted_at
  FROM quiz_attempt_results r
  JOIN quiz_attempts a ON a.id = r.attempt_id
  WHERE r.correct = 0
), history AS (
  SELECT user_id, question_id, count(*) AS lapses, max(answered_at) AS last_lapse_at
  FROM wrong_answers
  GROUP BY user_id, question_id
)
UPDATE review_cards AS c
SET lapses = h.lapses,
    last_lapse_at = h.last_lapse_at,
    training_since = CASE
      WHEN h.lapses >= 2 AND c.reps = 0 THEN cast(unixepoch('subsec') * 1000 AS integer)
    END
FROM history h
WHERE c.user_id = h.user_id AND c.question_id = h.question_id;
--> statement-breakpoint
CREATE INDEX review_cards_user_training_idx ON review_cards(user_id, training_since);
