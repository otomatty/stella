-- 「本の続き」に章を開き直した日時を使う。opened_at は初回だけ、last_opened_at は章を開くたびに更新する。
-- 既存の行は書き換えない (NULL のまま。参照側は max(last_opened_at, opened_at, passed_at) で読む)。
ALTER TABLE book_chapter_progress ADD COLUMN last_opened_at INTEGER;
