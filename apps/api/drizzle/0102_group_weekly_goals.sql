CREATE TABLE group_weekly_goals (
  group_id text NOT NULL REFERENCES groups(id) ON DELETE CASCADE,
  week_start text NOT NULL,
  target integer CONSTRAINT group_weekly_goals_target_check CHECK (target BETWEEN 1 AND 1000),
  set_by text REFERENCES profiles(id) ON DELETE SET NULL,
  created_at integer NOT NULL,
  PRIMARY KEY (group_id, week_start)
);
--> statement-breakpoint
CREATE TABLE group_weekly_goal_results (
  group_id text NOT NULL REFERENCES groups(id) ON DELETE CASCADE,
  week_start text NOT NULL,
  target integer NOT NULL,
  count integer NOT NULL,
  achieved_at integer,
  closed_at integer,
  PRIMARY KEY (group_id, week_start)
);
