CREATE TABLE articles (
  id TEXT PRIMARY KEY NOT NULL,
  package_id TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  summary TEXT NOT NULL,
  key_points TEXT NOT NULL,
  body TEXT NOT NULL,
  tags TEXT NOT NULL DEFAULT '[]',
  questions TEXT NOT NULL,
  content_hash TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'withdrawn')),
  published_at INTEGER,
  revision INTEGER NOT NULL DEFAULT 1,
  created_by TEXT REFERENCES profiles(id) ON DELETE SET NULL,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE INDEX articles_status_published_idx ON articles (status, published_at);
--> statement-breakpoint
CREATE TABLE article_progress (
  article_id TEXT NOT NULL REFERENCES articles(id) ON DELETE CASCADE,
  user_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  opened_at INTEGER,
  passed_at INTEGER,
  best_score INTEGER,
  PRIMARY KEY (article_id, user_id)
);
--> statement-breakpoint
CREATE INDEX article_progress_user_idx ON article_progress (user_id);
--> statement-breakpoint
CREATE TABLE article_quiz_attempts (
  id TEXT PRIMARY KEY NOT NULL,
  article_id TEXT NOT NULL REFERENCES articles(id) ON DELETE CASCADE,
  user_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  score INTEGER NOT NULL,
  passed INTEGER NOT NULL CHECK (passed IN (0, 1)),
  answers TEXT NOT NULL,
  submitted_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE INDEX article_quiz_attempts_user_idx ON article_quiz_attempts (user_id, submitted_at);
--> statement-breakpoint
CREATE INDEX article_quiz_attempts_article_idx ON article_quiz_attempts (article_id);
