-- #312: 問題のレッスンと課題・問題の対応は 0097 で lessons.problem_task_id / problem_id に移した。
-- 0097 を含む API が本番に出たあとなので、どのコードも読まなくなった task_problem_steps を落とす。
-- 索引は表と一緒に消えるが、名前を残すため先に明示して落とす。
DROP INDEX IF EXISTS `task_problem_steps_after_lesson_idx`;
--> statement-breakpoint
DROP INDEX IF EXISTS `task_problem_steps_step_lesson_idx`;
--> statement-breakpoint
DROP TABLE `task_problem_steps`;
