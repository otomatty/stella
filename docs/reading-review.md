# 本と記事の復習クイズ (共通設計)

作成日 2026-12-08 / 状態: 段階 1 と段階 3 (復習カードの共通化) を実装済み。段階 2 を実装中

## 1. 位置づけ

ステージにまとめるほどの分量がない知識を、記事として届けます。受講者は 1 本の文章を読み、クイズで要点を確かめます。

```text
教材の重さ
ステージ (単元・課題・前提・修了) ＞ 記事 (1 本の文章と復習クイズ) ＞ お知らせ (読むだけ、復習なし)
```

| 項目 | 本 | 記事 |
| --- | --- | --- |
| 中身 | 章ごとの要点・要約・クイズ | 1 本の文章・要点・クイズ |
| 書く人 | 本人 | 管理者 |
| 読む人 | 本人だけ | 受講者 |
| 置き場所 | D1 | D1 |
| 復習 | 今日の復習に混ぜる | 今日の復習に混ぜる |

記事は「章が 1 つだけで、受講者に公開する本」とみなせます。問題の形・採点・復習カードを共通にします。

## 2. 決めたこと

決定 (2026-12-08、オーナー決定)

- 記事の機能を作ります。本の段階 3 と記事の復習を、1 つの共通設計で作ります。
- 復習カードの表の作り直しは 1 回にまとめます。本と記事の列を同時に足します。
- 書く人は管理者だけです。管理画面から D1 に取り込みます。`packages/content` は公開リポジトリの中にあり、社内向けの記事も外から読めるため、記事の置き場所には使いません。
- 有効な受講者全員に公開します。グループ・ステージごとの公開は後の段階で検討します。
- 問題は本と同じく、手元の Claude のスキルで下書きします。
- 新着は通知ベルで知らせます。ホームのガイドの主ボタンは研修の続きに使います。
- 記事のクイズの合格は XP と印で祝います。合格そのものにポイントは付けません。ポイントは Extra ステージと交換する通貨なので、記事の数や合格回数で稼げる仕組みを増やさないためです (本の 7.1 節と同じ考え方です)。

今回の範囲から外すものは、サーバーでの AI 生成、受講者による記事の執筆、コメント、スキルツリーへの表示、VS Code の課題です。コメントを外すのは、既存のコメント機能 (`/api/lesson-comments`) が動画のあるレッスン専用だからです。

似た軽い教材の仕組み「発見教材」は、本番で依頼 7 件・教材 0 件のまま 2026-12 に廃止しました。記事は、管理者が書いて届ける形にします。受講者が教材を作ることを前提から外します。

## 3. 共通の問題の形

本の `BookQuestion` は `id`・`kind` (`single` / `multiple`)・`prompt`・`options`・`explanation`・`page` を持ちます。`page` は本だけの項目です。記事では使いません。

本の形式の検査から、問題を検査する部分を `packages/shared/src/reading/question.ts` に切り出します。関数名は実装に合わせます。本と記事で同じ検査を使います。本の形式と検査の結果は保ちます。

問題数・選択肢・解説の上限は `BOOK_PACKAGE_LIMITS` から共通の定義に移します。問題数は 3〜20 問を共通の範囲とし、記事はその内側の 3〜10 問とします。選択肢は 2〜6 個、各 500 文字までです。問題文は 1,000 文字、必須の解説は 2,000 文字までです。`single` は正解を 1 つ、`multiple` は 2 つ以上入れます。どの問題にも不正解の選択肢を 1 つ以上入れます。

回答の検査と採点も `packages/shared/src/reading/` に置き、本と記事で共通の関数を使います。全問に答え、選択肢は 0 始まりの番号で送ります。選んだ番号の組が正解の組と一致すれば 1 点です。0〜100 点に換算して四捨五入し、70 点以上を合格にします。正解と解説は採点後の応答で返します。

受験時は画面に出した版の `contentHash` を送ります。開いたあとに内容が変わっていれば 409 を返します。採点と記録の間に更新が入ったときも、古い版の受験は記録しません。

## 4. 記事の仕様

### 4.1 形式

1 本を 1 つの JSON ファイルにします。ファイル名は慣習として `<名前>.stellaarticle.json` とし、ファイル全体は UTF-8 で 300,000 バイトまでです。`format` は `"stella-article"`、`version` は `1` です。`id` は UUID です。同じ `id` のファイルを取り込むと、その記事の更新になります。

| 項目 | 内容 |
| --- | --- |
| `title` | 記事の題。1〜200 文字 |
| `summary` | 一覧に出す 1〜2 文。1〜300 文字 |
| `keyPoints` | 要点 3〜5 個。各 1〜200 文字 |
| `body` | Markdown の本文。1〜20,000 文字 |
| `tags` | 0〜10 個。各 1〜30 文字で重複不可。あとで記事をステージにまとめるときの目印 |
| `questions` | 共通の形の問題 3〜10 問 |

本と同じ画像の検査を使います。本文・要約・要点・問題文・選択肢・解説に Markdown の画像の記法を入れると誤りになります。本番の CSP が外部画像の読み込みを止めるためです。画面に生の HTML は描きません。

```json
{
  "format": "stella-article",
  "version": 1,
  "id": "e61ad4d4-28a6-4f26-8d8e-4324bda632e8",
  "title": "ファイル名で版を見分ける",
  "summary": "ファイル名に日付と版を入れ、必要な資料を探しやすくします。",
  "keyPoints": ["日付は年・月・日の順に書く", "版は v1、v2 のように付ける", "名前の付け方をそろえる"],
  "body": "## 名前の付け方\n\n共有する資料は `2026-12-08-meeting-v2.md` のように名付けます。日付を先頭に置くと、名前順で日付を追えます。同じ日の修正では版の番号を増やします。",
  "tags": ["ファイル操作"],
  "questions": [
    {
      "id": "q01",
      "kind": "single",
      "prompt": "日付を名前順で追うには、どの順で書きますか。",
      "options": [{ "label": "年・月・日", "correct": true }, { "label": "日・月・年" }],
      "explanation": "大きい単位から書くと、名前順で日付を追えます。"
    },
    {
      "id": "q02",
      "kind": "single",
      "prompt": "同じ日の資料を v1 から修正しました。次の版は何ですか。",
      "options": [{ "label": "v1" }, { "label": "v2", "correct": true }],
      "explanation": "修正したら版の番号を 1 つ増やします。"
    },
    {
      "id": "q03",
      "kind": "multiple",
      "prompt": "名前に入れると資料の新旧を見分ける手がかりになるものをすべて選びます。",
      "options": [
        { "label": "日付", "correct": true },
        { "label": "版の番号", "correct": true },
        { "label": "ファイルを置いた画面の幅" }
      ],
      "explanation": "日付と版の番号から、いつの何版かが分かります。"
    }
  ]
}
```

### 4.2 書く流れと状態

1. 管理者が手元で本文を書きます。
2. Claude のスキル `stella-article` で問題を下書きし、ファイルを検査します。記事と本にはそれぞれ `stella-article` と `stella-book` を使います。
3. 管理画面の「記事」 (`/admin/articles`) にファイルをドロップします。`dryRun` で形式の誤りや更新の内容を確かめます。
4. 新しい記事は下書きとして保存します。内容を読み直し、「公開する」を押します。

Claude Code では STELLA のチェックアウトで `bun run skills:install stella-article` を実行します。Claude アプリでは `bun run skills:pack stella-article` でできる `dist/skills/stella-article.zip` をスキルとしてアップロードします。

リポジトリでは `bun run article`、導入したスキルでは `node <スキルのフォルダー>/scripts/article.mjs` に続けて、次のコマンドを実行できます。

- `new <ファイル> --title <題>` で記事のひな形を作ります。
- `check <ファイル>` で取り込み形式を検査します。
- `preview <ファイル> [--out <ファイル>]` で読み直し用の Markdown を書き出します。

状態は「下書き」「公開中」「取り下げ」です。取り下げると、受講者の一覧・記事の画面・復習から外れます。カードと履歴は残ります。記事を削除すると、カードと復習ログも CASCADE で消えます。

### 4.3 データ

| 表 | 内容 |
| --- | --- |
| `articles` | 内部 ID (`id`)・ファイルの UUID (`package_id`、一意)・題・要約・要点 (JSON)・本文・タグ (JSON)・問題 (JSON)・内容のハッシュ (`content_hash`)・状態・公開日時・取り込み回数 (`revision`)・作成者・更新日時 |
| `article_progress` | 記事と利用者の組ごとに、初めて開いた日時・初めて合格した日時・最高点 |
| `article_quiz_attempts` | 記事・利用者・点数・合否・各問の選択と正誤 (JSON)・受験日時 |

記事の URL には内部 ID を使います。本と同じく、問題と選択肢は記事の 1 行に JSON で持ちます。取り込み時に D1 が書く行数を抑えるためです。D1 のバインドは 1 文につき 100 個までです。記事や利用者の削除で、対応する進み具合と受験記録は CASCADE で消えます。

### 4.4 API

| 対象 | API | 応答と動き |
| --- | --- | --- |
| 受講者 | `GET /api/articles` | 公開中の記事の題・要約・タグ・公開日と、自分の進み具合を `ArticleSummary[]` で返します |
| 受講者 | `GET /api/articles/:id` | 要点・本文・問題・`contentHash` を `ArticleView` で返し、初めて開いた日時を記録します。正解と解説は採点後に返します |
| 受講者 | `POST /api/articles/:id/quiz` | 公開中の記事の全問を採点し、受験と進み具合を記録します。得点・合否・各問の正誤・正解・解説を `ArticleQuizResult` で返します |
| 管理者 | `GET /api/admin/articles` | すべての状態の記事の一覧を `AdminArticleSummary[]` で返します |
| 管理者 | `POST /api/admin/articles/import` | ファイルを取り込みます。`?dryRun=1` では書き込まず確認結果を `ArticleImportPreview` で返します |
| 管理者 | `PATCH /api/admin/articles/:id` | 公開・取り下げなど、状態を変更します |
| 管理者 | `DELETE /api/admin/articles/:id` | 記事を削除します |

監査ログに取り込み・公開・取り下げ・削除を残します。管理者も、受講者の画面で公開中の記事を読み、クイズを解けます。進み具合は本人の行に記録します。受講者向けの集計は `learnerOnly` を使い、受講者だけを数えます。

### 4.5 画面と通知

| 画面 | 表示と操作 |
| --- | --- |
| 受講者のサイドバー | 「記事」から一覧を開きます |
| `/articles` | 記事をカードで並べます。未読・合格の印を出し、タグで絞り込めます |
| `/articles/$articleId` | 要点 → 本文 → 「クイズに進む」。問題は 1 問ずつ出します。全問の回答を送ったあと、各問の解説を出します |
| `/admin/articles` | 一覧・取り込み・公開・取り下げを行います |

初めて公開したとき (更新前の `published_at` が NULL のとき)、有効な受講者 (`role = student` で無効化されていない人) 全員に `article_published` を 1 人 1 通送り、通知ベルに「新しい記事」として出します。押すと `/articles/$articleId` を開きます。通知は `INSERT … SELECT` の 1 文で、状態の更新と同じ batch の先頭に置きます。通知 ID は `article-published:<記事 ID>:<受講者 ID>` で、payload には記事の ID と題だけを入れます。取り込み直し、取り下げ後の再公開、管理者には送りません。

## 5. 復習カードの共通化

### 5.1 列と制約

決定 (2026-12-08)。出どころごとに参照先の決まった列を持ちます。ステージ・本・記事のカードと解答ログを、既存の共通の表に記録します。カードは、ある人がある問題をどれだけ覚えているかを表します。

| 表 | 列・制約 | 変更 |
| --- | --- | --- |
| `review_cards` | `question_id` | NULL 可にします。`quiz_questions` への参照と削除時の CASCADE を保ちます |
| `review_cards` | `book_chapter_id`・`article_id` | NULL 可で足します。それぞれ `book_chapters`・`articles` を参照し、削除時は CASCADE します |
| `review_cards` | `question_key` | NULL 可で足します。章や記事の JSON にある問題の `id` です |
| `review_cards` | CHECK | 値が入るのは「`question_id` だけ」「`book_chapter_id` と `question_key` だけ」「`article_id` と `question_key` だけ」のいずれか 1 つです |
| `review_cards` | 一意索引 | (`user_id`, `question_id`) を保ち、(`user_id`, `book_chapter_id`, `question_key`) と (`user_id`, `article_id`, `question_key`) を足します。SQLite の一意索引は NULL を重複とみなしません |
| `review_logs` | `card_id` | 作り直した `review_cards` を参照します。削除時の CASCADE を保ちます |
| `review_logs` | `question_id` | NULL 可にします。本と記事では NULL を入れ、`card_id` からカードをたどって問題を特定します |

変更する列を除き、既存の列・既定値・制約・索引を保ちます。カードの特訓の列や、ログの `source` (`daily` / `training` / `retry` / `relearn`) も引き継ぎます。

採らなかった案は、汎用の `source_kind` と `source_id` の 2 列を持つ形です。種類を足すときの表の作り直しは省けますが、外部キーで参照先の存在を保証できません。本や記事を削除したときのカードの CASCADE も失われます。種類はしばらく増えない見込みなので、出どころごとの列を採ります。本と記事に続く 3 つ目の出どころを将来追加するときは、表をもう一度作り直します。

### 5.2 変える場所

本のカードは、`profiles.books_enabled` がオンの本人の本で、`books.review_enabled = 1` の場合に出せます。記事のカードは、記事が公開中で、カードの本人が有効な利用者の場合に出せます。ステージのカードは既存の条件を使います。

| 変える場所 | 変更 |
| --- | --- |
| `srs-access.ts` の `selectAccessibleCards` | 出どころごとに出題条件を確かめます。本と記事の問題は、対応する章・記事の JSON から `question_key` で引きます |
| `srs-cards.ts` の `applyOutcomesToCards` | 本人と出どころごとの条件を確かめ、クイズの正誤を既存のカードの更新処理に渡します。復習の解答を受けるときも、出題時と同じ条件を確かめます |
| `srs-queries.ts` の `loadMaterials` / `loadQuestions` | `loadMaterials` はステージのレッスンだけを返します (変更なし)。本と記事の出どころ (章の ID・題・ページ番号、記事の ID と題) は `loadQuestions` と解答の応答が `source` として返します |
| `SrsMaterialLink` と復習・特訓の画面 | `SrsMaterialLink` (ステージのレッスン) は変えません。本と記事の問題では `materials` は空配列で、見直す先は `source` から作ります (本の章 `/books/$bookId/$chapterId` とページ番号、記事 `/articles/$articleId`)。古い画面は `materials` が空なので教材のリンクを出さないだけで壊れません |
| 復習・特訓の出どころの表示 | ステージ名、「本: 〈書名〉 第 n 章」、「記事: 〈題〉」のいずれかを `srsSourceLabel` で 1 行にして出します |

問題の `id` は章や記事をまたいで重複し得ます。復習の出題と解答は、カードの ID でどの問題かを特定します。

#### 実装した API の形 (段階 3、2026-12-08)

- 出題の ID は、ステージの問題は従来どおり `quiz_questions.id`、本と記事の問題は `card:<review_cards.id>` です。選択肢の ID は 0 始まりの添え字の文字列 (`"0"`、`"1"`、…) です。`POST /api/srs/answer` は `question_id` が `card:` で始まればカード ID で本人のカードを引き、章・記事の JSON から `question_key` の問題を取り出して採点します (正解は `correct` の添え字、解説は `explanation`)。古い画面も受け取った ID をそのまま送るので互換です。
- 出どころは `SrsQuestionSource` (`kind: "stage" | "book" | "article"`) で、`SrsTrainingQuestion.source` (出題)・`SrsAnswerResult.source`・`SrsTrainingPlanItem.source` に入ります。本は書名・章の題・章の番号 (`book_chapters.order + 1`)・ページを持ちます。
- `SrsTrainingPlanItem` の `quiz_lesson_id`・`quiz_lesson_title`・`stage_id`・`stage_title` は、本と記事の問題では null です。
- 出題の条件 (`selectAccessibleCards`) は 1 つのクエリで 3 つの出どころを扱います。本は本人の本で `review_enabled = 1` かつ本人の `books_enabled = 1`、記事は公開中で、どちらも `question_key` の問題が今の JSON にあることを `json_each` で確かめます。
- カードは、本と記事のクイズで受験を記録できたあとに、採点した版 (`content_hash`) が今の章・記事と同じときだけ作る・更新します (取り込み直しと競合して古い採点でカードを作らないため)。カードの文は受験・進捗・学習ログと同じ batch に入れ、その受験が記録されていなければカードも書きません (カードだけ失敗して受験が残り、再送で別の受験になることを防ぐため)。既存カードの更新は、読んだときから変わっていない (`last_reviewed_at`・`reps`・`lapses` が同じ) ときだけで (1 回の解答で `reps` か `lapses` のどちらかが必ず増えるので、読んだあとの解答を見分けられる)、同時の採点が先に進めたカードや、読んだあとに別の受験が先に作ったカードは、この受験の分を飛ばします (再計算はしません。今日の復習の `answerCard` と同じ考え方)。過去の受験からのカードの補完はしません (本の受験は版を記録していないため)。
- 取り込み直しでは、同じ問題 ID で問題の種類・問題文・選択肢 (文言と正解) が同じカードを保ちます。解説・ページだけの変更は保ちます。変わった問題と消えた問題のカードは、章・記事の更新と同じ batch で削除します (ログは CASCADE)。差分を読んだときの版 (`revision`) が今も現行のときだけ、この batch のすべての書き込み (カード削除・本文と章の upsert・章の削除) が効きます。読んだあとに別の取り込みが入ったときは、何も書かずに 409 (「同時に更新されました。もう一度取り込んでください」) を返します。
- 「今日の復習」の枠は、本と記事を合わせて各回 4 問 (`READING_SLOT_MAX`、その回にすでに解いた通常の復習 (`source = daily`) の本・記事の数を引く。夜の解き直し `relearn` は数えず、差し引きもしない) までです。[特訓中の期日切れ…、それ以外…] の順で数え、ステージの問題が足りない回は外した本・記事で残りの枠を埋めます。前倒しの補充 (`SLOT_MIN`) は変えません。

### 5.3 migration

`articles` 表を作る migration は、作り直しの migration より前か、同じ migration の先頭に置きます。カードの外部キーの参照先が要るためです。

D1 は外部キーを常に有効にします。`defer_foreign_keys` を付けても、親の表を消すと子の行が CASCADE で消えます。次の手順で全行を引き継ぎます。

1. 仮の名前で新しい `review_cards` と `review_logs` を作ります。新しいログの `card_id` は新しいカードの表を参照します。
2. カード、ログの順に、ID と各列の値を保って全行を写します。
3. **旧 `review_logs` を先に消してから**、旧 `review_cards` を消します。
4. `ALTER TABLE` で新しいカードとログの表を元の名前に戻し、索引を作ります。カードの表の名前を戻すと、ログの外部キーの参照先も新しい名前に書き換わります。

upgrade テストでは `node:sqlite` で直前の migration まで適用し、行を用意してから作り直しの migration を適用します。両表の行数・ID・各列の値・既存の索引と、既存のクイズの行が変わらないことを確かめます。CHECK と 3 つの一意制約、削除時の CASCADE が効くことも確かめます。

本番では全行を写すため、書き込みは表ごとに「行数 × (1 + 索引の数)」です。D1 の無料枠 (1 日 10 万行の書き込み) を超えてもよいとオーナーが決めています。

## 6. 復習に混ぜる決まり

- クイズで解いた問題が、その利用者の復習カードになります。「今日の復習」と「特訓」には、ステージ・本・記事の問題を混ぜて出します。
- 「今日の復習」は既存の期限順を使い、特訓中の問題を先に出す枠は各回 4 問までです。各回の最大 10 問 (`SLOT_MAX`) は増やしません。
- 出どころを 1 行で出します (「本: 〈書名〉 第 3 章」「記事: 〈題〉」)。見直す教材は、ステージではレッスン、本では章の要約とページ番号、記事では記事のページです。
- 取り込み直しでは、同じ問題 ID で問題文・選択肢・正解が同じ問題のカードを保ちます。変わった問題はカードを作り直します。消えた問題のカードは削除します。カードを削除すると解答ログも CASCADE で消えます。
- 「復習に入れる」は本ごとの設定です。オフでもカードと履歴を保ちます。記事は取り下げで復習から外し、カードと履歴を保ちます。
- 枠の上限は、本と記事を合わせて「今日の復習」の各回 4 問までです。ステージの問題が足りない回は、この上限を超えて残りの枠を埋めます。
- 夜の解き直し (朝の誤答) は 4 問の枠の外で出します。

## 7. ゲーミフィケーション

- ミッション「復習を 5 問解く」と特訓の解答の集計は、既存の `review_logs` を使います。本と記事の復習も今の集計で数えられます。
- 最終学習日と管理者向けの学習日の集計も、今の `review_logs` の読み取りで本と記事の復習を拾います。
- 記事のクイズに初めて合格したとき、本の章と同じく、日別学習ログ (`study_activity.completed_lessons`) と時間帯別の学習ログ (`study_activity_hours`) に 1 件足します。足すかどうかは「この受験が合格で、進捗の `passed_at` がまだ NULL」という DB の式で決め、受験の記録と同じ batch の中、進捗の更新より前に置くので、同時に 2 回合格を送っても 1 件だけです。既存のミッションと連続学習はこの記録を使います。XP の「完了レッスン」は `lesson_progress` を数え、この記録を読まないので、二重には数えません。
- 記事のクイズに初めて合格したときは、本の章と同じ 30 XP を加え、記事に「合格」の印を付けます。XP は件数から計算し、合格した本の章と記事のクイズの数 (`passedReadingQuizzes`) と、全章に合格した本の数 (`completedBooks`、章が 0 の本は数えない) を `GET /api/skill-profile/mine` の内訳に足します。本の利用設定がオフになっても、過去の合格は数えます。記事の合格に専用のポイントは付けません。管理者に見せる XP の合計とレベルは、読了した本の分 (100 XP) を除いて作り、合計から冊数を逆算できないようにします (本人向けは含めます)。
- 管理者の育成メモの AI には件数だけを渡します。記事の題・本文・問題は材料から外します。

## 8. 段階

| 段階 | 内容 | D1 |
| --- | --- | --- |
| 1 | 共通の問題の形と採点を切り出す。本の挙動は保つ | なし |
| 2 | 記事の取り込み・管理画面・受講者の一覧と記事の画面・クイズ | `articles`・`article_progress`・`article_quiz_attempts` |
| 3 | 復習カードの共通化。本の段階 3 と記事の復習を一緒に作る (実装済み、migration 0121) | `review_cards`・`review_logs` の作り直し |
| 4 | 通知・ミッション・XP・ホーム (実装済み) | なし |

本の設計書の 11 節にある段階 3 は、この文書の段階 3 と同じものです。

## 9. 決定の一覧 (2026-12-08)

| 項目 | 決定 |
| --- | --- |
| 機能の名前 | 「記事」(`/articles`) |
| 書く人 | 管理者だけ |
| 置き場所と取り込み | 管理画面から D1 に取り込みます |
| 手元の下書きと検査 | 記事専用の `stella-article` を使います。本には `stella-book` を使います |
| 公開範囲 | 有効な受講者全員。グループ・ステージごとの公開は後の段階 |
| 記事の形式の上限 | 本文 20,000 文字、要点 3〜5 個、タグ 0〜10 個、問題 3〜10 問 |
| 復習の枠の上限 | 本と記事を合わせて各回 4 問までです。ステージの問題が足りなければ残りを埋めます |
| 新着の知らせ方 | 通知ベルで知らせます。ホームのガイドの主ボタンは研修の続きに使います |
| ポイントと XP | 記事専用のポイントは付けず、初回合格を 30 XP と「合格」の印で祝います |

## 10. 未決

| 項目 | 決めること |
| --- | --- |
| 記事からステージへまとめる手順 | タグを目印にまとめるときの手順を決めます |

## 11. 参照

- [本の設計書](books.md) (問題の形式は 3 節、手元のスキルは 4 節、ポイントと XP は 7.1 節、段階は 11 節)
- [ポイント・ミッション・ポイント交換](points.md) (2・3 節)、[グループ機能](groups.md) (公開と所属は 3・5 節、通知は 7・8 節)
- [AGENTS.md](../AGENTS.md) の「発見教材」「Web の CSP」「管理者が受講者の画面で確かめる」「今日の復習・特訓」
- 本の検査と採点。`packages/shared/src/books/book-package.ts`、`apps/api/src/routes/books.ts`
- 復習の表。`apps/api/drizzle/0019_amused_terrax.sql`、`apps/api/drizzle/0042_fk_child_indexes.sql`、`apps/api/drizzle/0109_training.sql`、`apps/api/src/db/schema.ts`
- 出題・カードの更新・見直し。`apps/api/src/lib/srs-access.ts`、`apps/api/src/lib/srs-cards.ts`、`apps/api/src/lib/srs-queries.ts`、`apps/api/src/routes/srs.ts`、`apps/api/src/routes/srs-training.ts`、`packages/shared/src/srs/types.ts`、`packages/shared/src/srs/training.ts`
- 通知・受講者の集計。`packages/shared/src/cms/types.ts`、`apps/api/src/lib/learner-scope.ts`、`apps/api/src/lib/points.ts`、`apps/api/src/lib/last-learning-date.ts`、`apps/api/src/lib/admin-users.ts`
- D1 の外部キー・上限・書き込みの数え方。[Foreign keys](https://developers.cloudflare.com/d1/sql-api/foreign-keys/)、[Limits](https://developers.cloudflare.com/d1/platform/limits/)、[Pricing](https://developers.cloudflare.com/d1/platform/pricing/)
- 手元で使うスキル。[Use Skills in Claude](https://support.claude.com/en/articles/12512180-use-skills-in-claude)、[How to create custom Skills](https://support.claude.com/en/articles/12512198-how-to-create-custom-skills)
