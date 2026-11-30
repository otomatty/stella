CREATE TABLE quiz_attempt_results (
  attempt_id text NOT NULL REFERENCES quiz_attempts(id) ON DELETE CASCADE,
  -- seed は受験を新しいクイズへ付け替えてから旧クイズを削除する。
  -- 正誤の行は受験・設問に紐づけて残すため、quiz_id に外部キーを付けない。
  quiz_id text NOT NULL,
  question_id text NOT NULL REFERENCES quiz_questions(id) ON DELETE CASCADE,
  user_id text NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  correct integer NOT NULL CONSTRAINT quiz_attempt_results_correct_check CHECK (correct IN (0, 1)),
  PRIMARY KEY (attempt_id, question_id)
);
--> statement-breakpoint
CREATE INDEX quiz_attempt_results_question_id_idx ON quiz_attempt_results(question_id);
--> statement-breakpoint
CREATE INDEX quiz_attempt_results_user_id_idx ON quiz_attempt_results(user_id);
--> statement-breakpoint
-- 既存の受験は移行時点の正解で採点する。壊れた JSON や配列でない answers の受験は集計から除く。
WITH attempt_answers AS (
  SELECT id, quiz_id, user_id,
    CASE WHEN json_valid(answers) THEN
      CASE WHEN json_type(answers) = 'array' THEN answers END
    END AS answers
  FROM quiz_attempts
),
ranked_answers AS (
  SELECT a.id AS attempt_id, json_extract(answer.value, '$.question_id') AS question_id,
    CASE WHEN json_type(answer.value, '$.selected_option_ids') = 'array'
      THEN json_extract(answer.value, '$.selected_option_ids')
      ELSE '[]'
    END AS selected_ids,
    -- 送信時と同様、同じ設問の回答が複数あれば最後の回答を使う。
    row_number() OVER (
      PARTITION BY a.id, json_extract(answer.value, '$.question_id')
      ORDER BY answer.key DESC
    ) AS answer_rank
  FROM attempt_answers AS a
  CROSS JOIN json_each(a.answers) AS answer
  WHERE answer.type = 'object'
)
INSERT INTO quiz_attempt_results (attempt_id, quiz_id, question_id, user_id, correct)
SELECT a.id, a.quiz_id, q.id, a.user_id,
  -- 送信時と同様、回答項目がない設問の選択集合は空とする。
  (
    WITH selected AS (
      SELECT value AS id FROM json_each(coalesce(answer.selected_ids, '[]'))
    ),
    correct_options AS (
      SELECT id FROM quiz_options WHERE question_id = q.id AND is_correct = 1
    )
    SELECT NOT EXISTS (SELECT id FROM selected EXCEPT SELECT id FROM correct_options)
       AND NOT EXISTS (SELECT id FROM correct_options EXCEPT SELECT id FROM selected)
  )
FROM attempt_answers AS a
INNER JOIN quiz_questions AS q ON q.quiz_id = a.quiz_id
LEFT JOIN ranked_answers AS answer
  ON answer.attempt_id = a.id AND answer.question_id = q.id AND answer.answer_rank = 1
WHERE a.answers IS NOT NULL;
