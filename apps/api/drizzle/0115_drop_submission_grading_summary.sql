-- 旧形式のコード演習の採点のまとめを保存していた列を、#440 で API が読まなくなったため削除する。
ALTER TABLE submissions DROP COLUMN grading_summary;
