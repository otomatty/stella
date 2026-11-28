CREATE TABLE `stage_offers` (
  `stage_id` text PRIMARY KEY NOT NULL REFERENCES `stages`(`id`) ON DELETE CASCADE,
  `mode` text NOT NULL,
  `price` integer NOT NULL,
  `updated_by` text REFERENCES `profiles`(`id`) ON DELETE SET NULL,
  `created_at` integer NOT NULL,
  `updated_at` integer NOT NULL,
  CONSTRAINT `stage_offers_price_check` CHECK (
    typeof(`price`) = 'integer' AND
    ((`mode` = 'auto' AND `price` = 0) OR (`mode` = 'purchase' AND `price` BETWEEN 1 AND 100000))
  )
);
--> statement-breakpoint
CREATE TABLE `stage_entitlements` (
  `stage_id` text NOT NULL REFERENCES `stages`(`id`) ON DELETE CASCADE,
  `profile_id` text NOT NULL REFERENCES `profiles`(`id`) ON DELETE CASCADE,
  `source` text NOT NULL,
  `price_paid` integer NOT NULL DEFAULT 0,
  `acquired_at` integer NOT NULL,
  PRIMARY KEY (`stage_id`, `profile_id`),
  CONSTRAINT `stage_entitlements_source_check` CHECK (`source` IN ('purchase', 'auto')),
  CONSTRAINT `stage_entitlements_price_check` CHECK (`price_paid` >= 0)
);
--> statement-breakpoint
CREATE INDEX `stage_entitlements_profile_idx` ON `stage_entitlements` (`profile_id`);
--> statement-breakpoint
CREATE VIEW `effective_stage_access` (`stage_id`, `profile_id`, `source`) AS
SELECT `stage_id`, `profile_id`, CASE WHEN `group_id` IS NULL THEN 'grant' ELSE 'group' END
FROM `effective_stage_grants`
UNION ALL
SELECT `stage_id`, `profile_id`, `source` FROM `stage_entitlements`;
