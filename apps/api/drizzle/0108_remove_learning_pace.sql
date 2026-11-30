DROP TRIGGER learning_pace_start;
--> statement-breakpoint
DROP TRIGGER learning_pace_hours_changed;
--> statement-breakpoint
DROP TABLE learning_pace_changes;
--> statement-breakpoint
DROP TABLE learning_diagnostics;
--> statement-breakpoint
ALTER TABLE profiles DROP COLUMN weekly_hours;
--> statement-breakpoint
ALTER TABLE profiles DROP COLUMN learning_start_date;
--> statement-breakpoint
DELETE FROM notifications WHERE type = 'learning_pace_delayed';
--> statement-breakpoint
UPDATE mentor_memos SET suggested_action = NULL WHERE suggested_action = 'pace';
