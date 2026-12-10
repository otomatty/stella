-- 記事の報告 (読者が問題のある記事を管理者に知らせる)。docs/articles.md 5.1 節・8.1 節。
-- 1 人が同じ記事に送れるのは 1 回 (主キー)。解決済みの報告も残し、再度の報告は断る。
-- 記事または報告者を消すと、報告も消える。作者には報告者の名前を見せない。
CREATE TABLE article_reports (
  article_id TEXT NOT NULL REFERENCES articles(id) ON DELETE CASCADE,
  reporter_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  reason TEXT NOT NULL CHECK (length(reason) BETWEEN 1 AND 500),
  resolved_at INTEGER,
  created_at INTEGER NOT NULL,
  PRIMARY KEY (article_id, reporter_id)
);
--> statement-breakpoint
CREATE INDEX article_reports_reporter_idx ON article_reports (reporter_id);
--> statement-breakpoint
CREATE INDEX article_reports_open_idx ON article_reports (resolved_at, article_id);
