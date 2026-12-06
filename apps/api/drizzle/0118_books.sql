ALTER TABLE profiles ADD COLUMN books_enabled INTEGER NOT NULL DEFAULT 0;
--> statement-breakpoint
CREATE TABLE books (
  id TEXT PRIMARY KEY NOT NULL,
  owner_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  package_id TEXT NOT NULL,
  title TEXT NOT NULL,
  authors TEXT NOT NULL DEFAULT '[]',
  isbn TEXT,
  edition TEXT,
  review_enabled INTEGER NOT NULL DEFAULT 1 CHECK (review_enabled IN (0, 1)),
  revision INTEGER NOT NULL DEFAULT 1,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX books_owner_package_uq ON books (owner_id, package_id);
--> statement-breakpoint
CREATE TABLE book_chapters (
  id TEXT PRIMARY KEY NOT NULL,
  book_id TEXT NOT NULL REFERENCES books(id) ON DELETE CASCADE,
  key TEXT NOT NULL,
  "order" INTEGER NOT NULL,
  title TEXT NOT NULL,
  pages TEXT,
  key_points TEXT NOT NULL,
  summary TEXT NOT NULL,
  questions TEXT NOT NULL,
  content_hash TEXT NOT NULL,
  updated_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX book_chapters_book_key_uq ON book_chapters (book_id, key);
--> statement-breakpoint
CREATE TABLE book_chapter_progress (
  chapter_id TEXT NOT NULL REFERENCES book_chapters(id) ON DELETE CASCADE,
  user_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  opened_at INTEGER,
  passed_at INTEGER,
  best_score INTEGER,
  PRIMARY KEY (chapter_id, user_id)
);
--> statement-breakpoint
CREATE TABLE book_quiz_attempts (
  id TEXT PRIMARY KEY NOT NULL,
  chapter_id TEXT NOT NULL REFERENCES book_chapters(id) ON DELETE CASCADE,
  user_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  score INTEGER NOT NULL,
  passed INTEGER NOT NULL CHECK (passed IN (0, 1)),
  answers TEXT NOT NULL,
  submitted_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE INDEX book_quiz_attempts_user_idx ON book_quiz_attempts (user_id, submitted_at);
--> statement-breakpoint
CREATE INDEX book_quiz_attempts_chapter_idx ON book_quiz_attempts (chapter_id);
--> statement-breakpoint
CREATE INDEX book_chapter_progress_user_idx ON book_chapter_progress (user_id);
