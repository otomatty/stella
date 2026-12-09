-- 記事の公開範囲 (全体 app / グループ groups) と作者。docs/articles.md 3 節・8.1 節。
-- articles と groups は作り直さない。D1 は外部キーが常に有効で、articles を
-- 作り直すと article_progress・article_quiz_attempts・review_cards が CASCADE で消える。
-- author_id は作成者 (created_by) を写す。作成者が既に NULL の記事は作者なしのまま残す。
-- groups.allow_articles の既定はオフ。既存のグループはオフのまま (UPDATE しない)。
ALTER TABLE articles ADD COLUMN author_id TEXT REFERENCES profiles(id) ON DELETE CASCADE;
--> statement-breakpoint
ALTER TABLE articles ADD COLUMN audience TEXT NOT NULL DEFAULT 'app' CHECK (audience IN ('app', 'groups'));
--> statement-breakpoint
ALTER TABLE articles ADD COLUMN withdrawn_by TEXT REFERENCES profiles(id) ON DELETE SET NULL;
--> statement-breakpoint
ALTER TABLE articles ADD COLUMN withdraw_reason TEXT CHECK (withdraw_reason IS NULL OR length(withdraw_reason) <= 500);
--> statement-breakpoint
ALTER TABLE articles ADD COLUMN own_words_confirmed_at INTEGER;
--> statement-breakpoint
UPDATE articles SET author_id = created_by;
--> statement-breakpoint
CREATE TABLE article_groups (
  article_id TEXT NOT NULL REFERENCES articles(id) ON DELETE CASCADE,
  group_id TEXT NOT NULL REFERENCES groups(id) ON DELETE CASCADE,
  PRIMARY KEY (article_id, group_id)
);
--> statement-breakpoint
CREATE INDEX article_groups_group_idx ON article_groups (group_id);
--> statement-breakpoint
ALTER TABLE groups ADD COLUMN allow_articles INTEGER NOT NULL DEFAULT 0 CHECK (allow_articles IN (0, 1));
--> statement-breakpoint
CREATE INDEX articles_author_idx ON articles (author_id);
