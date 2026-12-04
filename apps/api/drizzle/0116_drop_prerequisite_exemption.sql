DELETE FROM stage_unlocks WHERE via = 'staff';
--> statement-breakpoint
DROP VIEW effective_stage_unlocks;
--> statement-breakpoint
ALTER TABLE group_stages DROP COLUMN exempt;
