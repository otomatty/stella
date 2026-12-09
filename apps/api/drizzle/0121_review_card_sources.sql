-- 復習カードの出どころを増やす (docs/reading-review.md §5)。
-- review_cards.question_id (quiz_questions) に加え、本の章 (book_chapter_id) と記事 (article_id) の
-- 問題を question_key 付きで持てるようにする。review_logs.question_id も NULL 可にする。
-- 列の追加だけでは question_id の NOT NULL を外せないので、2 表を作り直して全行を ID ごと写す。
-- D1 は外部キーが常に有効なので、子 (review_logs) を先に消してから親 (review_cards) を消す。
CREATE TABLE `review_cards_new` (
	`id` text PRIMARY KEY NOT NULL,
	`tenant_id` text NOT NULL,
	`user_id` text NOT NULL,
	`question_id` text,
	`book_chapter_id` text,
	`article_id` text,
	`question_key` text,
	`ease` real DEFAULT 2.5 NOT NULL,
	`interval_days` integer DEFAULT 1 NOT NULL,
	`reps` integer DEFAULT 0 NOT NULL,
	`due_date` text NOT NULL,
	`last_reviewed_at` integer NOT NULL,
	`created_at` integer NOT NULL,
	`lapses` integer DEFAULT 0 NOT NULL,
	`last_lapse_at` integer,
	`recent_outcomes` text DEFAULT '' NOT NULL,
	`streak_days` integer DEFAULT 0 NOT NULL,
	`last_correct_date` text,
	`training_since` integer,
	`mastered_at` integer,
	FOREIGN KEY (`tenant_id`) REFERENCES `tenants`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`user_id`) REFERENCES `profiles`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`question_id`) REFERENCES `quiz_questions`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`book_chapter_id`) REFERENCES `book_chapters`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`article_id`) REFERENCES `articles`(`id`) ON UPDATE no action ON DELETE cascade,
	CONSTRAINT `review_cards_source_ck` CHECK (
		(`question_id` IS NOT NULL AND `book_chapter_id` IS NULL AND `article_id` IS NULL AND `question_key` IS NULL)
		OR (`question_id` IS NULL AND `book_chapter_id` IS NOT NULL AND `article_id` IS NULL AND `question_key` IS NOT NULL)
		OR (`question_id` IS NULL AND `book_chapter_id` IS NULL AND `article_id` IS NOT NULL AND `question_key` IS NOT NULL)
	)
);
--> statement-breakpoint
CREATE TABLE `review_logs_new` (
	`id` text PRIMARY KEY NOT NULL,
	`tenant_id` text NOT NULL,
	`user_id` text NOT NULL,
	`card_id` text NOT NULL,
	`question_id` text,
	`correct` integer NOT NULL,
	`answered_at` integer NOT NULL,
	`source` text DEFAULT 'daily' NOT NULL CHECK (`source` IN ('daily', 'training', 'retry', 'relearn')),
	FOREIGN KEY (`tenant_id`) REFERENCES `tenants`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`user_id`) REFERENCES `profiles`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`card_id`) REFERENCES `review_cards_new`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
INSERT INTO `review_cards_new` (
	`id`, `tenant_id`, `user_id`, `question_id`, `ease`, `interval_days`, `reps`, `due_date`,
	`last_reviewed_at`, `created_at`, `lapses`, `last_lapse_at`, `recent_outcomes`, `streak_days`,
	`last_correct_date`, `training_since`, `mastered_at`
)
SELECT
	`id`, `tenant_id`, `user_id`, `question_id`, `ease`, `interval_days`, `reps`, `due_date`,
	`last_reviewed_at`, `created_at`, `lapses`, `last_lapse_at`, `recent_outcomes`, `streak_days`,
	`last_correct_date`, `training_since`, `mastered_at`
FROM `review_cards`;
--> statement-breakpoint
INSERT INTO `review_logs_new` (
	`id`, `tenant_id`, `user_id`, `card_id`, `question_id`, `correct`, `answered_at`, `source`
)
SELECT `id`, `tenant_id`, `user_id`, `card_id`, `question_id`, `correct`, `answered_at`, `source`
FROM `review_logs`;
--> statement-breakpoint
DROP TABLE `review_logs`;
--> statement-breakpoint
DROP TABLE `review_cards`;
--> statement-breakpoint
ALTER TABLE `review_cards_new` RENAME TO `review_cards`;
--> statement-breakpoint
ALTER TABLE `review_logs_new` RENAME TO `review_logs`;
--> statement-breakpoint
CREATE UNIQUE INDEX `review_cards_user_question_uq` ON `review_cards` (`user_id`,`question_id`);
--> statement-breakpoint
CREATE UNIQUE INDEX `review_cards_user_chapter_question_uq` ON `review_cards` (`user_id`,`book_chapter_id`,`question_key`);
--> statement-breakpoint
CREATE UNIQUE INDEX `review_cards_user_article_question_uq` ON `review_cards` (`user_id`,`article_id`,`question_key`);
--> statement-breakpoint
CREATE INDEX `review_cards_user_due_idx` ON `review_cards` (`user_id`,`due_date`);
--> statement-breakpoint
CREATE INDEX `review_cards_user_training_idx` ON `review_cards` (`user_id`,`training_since`);
--> statement-breakpoint
CREATE INDEX `review_cards_question_id_idx` ON `review_cards` (`question_id`);
--> statement-breakpoint
CREATE INDEX `review_cards_book_chapter_id_idx` ON `review_cards` (`book_chapter_id`);
--> statement-breakpoint
CREATE INDEX `review_cards_article_id_idx` ON `review_cards` (`article_id`);
--> statement-breakpoint
CREATE INDEX `review_logs_user_answered_idx` ON `review_logs` (`user_id`,`answered_at`);
--> statement-breakpoint
CREATE INDEX `review_logs_card_id_idx` ON `review_logs` (`card_id`);
