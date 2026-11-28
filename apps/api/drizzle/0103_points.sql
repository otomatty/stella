CREATE TABLE `point_accounts` (
  `user_id` text PRIMARY KEY NOT NULL REFERENCES `profiles`(`id`) ON DELETE CASCADE,
  `balance` integer NOT NULL DEFAULT 0,
  `earned_total` integer NOT NULL DEFAULT 0,
  `started_on` text NOT NULL,
  `created_at` integer NOT NULL,
  `updated_at` integer NOT NULL,
  CONSTRAINT `point_accounts_balance_check` CHECK (`balance` >= 0)
);
--> statement-breakpoint
CREATE TABLE `point_ledger` (
  `id` text PRIMARY KEY NOT NULL,
  `user_id` text NOT NULL REFERENCES `profiles`(`id`) ON DELETE CASCADE,
  `delta` integer NOT NULL,
  `kind` text NOT NULL,
  `ref_key` text NOT NULL,
  `study_date` text,
  `stage_id` text REFERENCES `stages`(`id`) ON DELETE SET NULL,
  `note` text,
  `created_by` text,
  `created_at` integer NOT NULL,
  CONSTRAINT `point_ledger_delta_check` CHECK (`delta` <> 0),
  CONSTRAINT `point_ledger_kind_check` CHECK (`kind` IN ('mission', 'daily_bonus', 'streak', 'stage_clear', 'purchase', 'adjust'))
);
--> statement-breakpoint
CREATE UNIQUE INDEX `point_ledger_ref_uq` ON `point_ledger` (`user_id`, `kind`, `ref_key`);
--> statement-breakpoint
CREATE INDEX `point_ledger_user_created_idx` ON `point_ledger` (`user_id`, `created_at`);
--> statement-breakpoint
CREATE TRIGGER `point_ledger_require_account`
BEFORE INSERT ON `point_ledger`
WHEN NOT EXISTS (SELECT 1 FROM `point_accounts` WHERE `user_id` = NEW.`user_id`)
BEGIN
  SELECT RAISE(ABORT, 'point account required');
END;
--> statement-breakpoint
CREATE TRIGGER `point_ledger_update_account`
AFTER INSERT ON `point_ledger`
BEGIN
  UPDATE `point_accounts`
  SET `balance` = `balance` + NEW.`delta`,
      `earned_total` = `earned_total` + max(NEW.`delta`, 0),
      `updated_at` = NEW.`created_at`
  WHERE `user_id` = NEW.`user_id`;
END;
