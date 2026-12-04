-- 受講者への公開実績がない発見教材を廃止する。
-- 自動で積まれたリクエストも含め、外部キーで参照する側から専用の表を削除する。
DROP TABLE discovery_attempts;
--> statement-breakpoint
DROP TABLE discovery_materials;
--> statement-breakpoint
DROP TABLE discovery_requests;
