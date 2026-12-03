# 教材の導入手順

**デフォルトは、別のステージを `stages/<slug>/` として新しく作ることです。** TypeScript 入門は同じ形の 1 ステージです。既存のステージの中にトピックを足す場合だけ [B. 既存のステージに足す](#b-既存のステージに足す) を見てください。

執筆ルールの正本は [CLAUDE.md](CLAUDE.md) と [STYLE_GUIDE.md](STYLE_GUIDE.md) です。
**そもそも何を教材にするか**（外部で見つけたテーマの適格性判定と、目標・範囲・規模・評価の決め方）は
[THEME_TO_STAGE.md](THEME_TO_STAGE.md) にあります。このファイルは、それが決まった後の手順です。

## 配信の流れ

```text
packages/content/stages/<slug>/
        │
        ├─ stage.json
        ├─ modules/**/slides.md / steps.md / practice.md
        │         └── seed (export-seed-sql) ──► D1: courses / sections / lessons / quizzes
        │
        ├─ thumbnail.webp                （任意。一覧カードのサムネイル）
        │         └── upload-materials ──► R2 ＋ seed ──► D1: courses.thumbnail_path
        │
        ├─ icon.svg                      （任意。スキルツリーの星に出す単色アイコン）
        │         └── upload-materials ──► R2 ＋ seed ──► D1: stages.icon_path
        │
        └─ modules/**/assets/*.svg
                  └── upload-materials ──► R2
```

- 本文は `bun run db:seed`（本番は `db:seed:remote:content`）で D1 に入る
- 図解 SVG とサムネイルは `main` への push で自動反映（デプロイが seed の前に R2 へ流す）
- ローカルに入れるときだけ `bun run --filter=@stella/content upload` を手で叩く
- 受講者が見るには講師 / 管理者が enrollment する。本番 seed は Google ログインした本人を自動登録しない
- 新形式は `knowledge.md` の知識問題、旧形式は `practice.md` の確認クイズが LMS の quiz になる。新形式のコード課題は `tasks/` に置く

| ファイル | LMS |
| --- | --- |
| `stage.json` | コース（タイトル・説明） |
| `thumbnail.webp` / `.png` / `.jpg` | 一覧カードのサムネイル（任意） |
| `icon.svg` | スキルツリーの星に出すステージアイコン（任意） |
| モジュールディレクトリ | セクション |
| トピックの `slides.md` | レッスン（slides） |
| `steps.md` | レッスン（text、手順）。課題文の無い単元で必要な場合 |
| `knowledge.md` の知識問題、または旧形式の `practice.md` の「確認クイズ」 | レッスン（quiz） |

---

## 新カリキュラムの format 2

参照元の作成・講師承認・旧形式への段階的な適用は [SOURCE_GUIDE.md](SOURCE_GUIDE.md) を参照してください。共通台帳は `sources/registry.json`、使用箇所は単元の `references.json` です。

単元は **モジュール** に対応します。`stage.json` に `"format": 2`・`plannedHours`（正の時間数）・`environment`（環境台帳の ID）を書きます。見本は `stages/dev-env-basics/` です。format を省略したステージは従来の読み込みと seed のままです。

まとめ (`doc.md`) は廃止しました (#278)。課題文の無い単元で OS 別の手順や進め方の決まりが要るときは、`steps.md` に書きます。まとめや解説は書きません。スライドを作らない知識問題だけのレッスンは、`knowledge.md` の先頭の front-matter に `title: 表示名` を書きます。題が無いときは単元の題、それも無いときはレッスンのディレクトリ名を使います。スライドがない場合は、単元とレッスンのディレクトリ名からレッスン ID が決まります。

知識問題で読ませるコードや表は、設問の見出しの下、選択肢の前に書くと、問題の本文として画面に出ます。選択肢と解答の間や、解答と次の設問の間に文を書くとエラーになります。最後の解答のあとには参考情報を書けます。

クイズに付けた `title` は、手順と併設した場合にもクイズの表示名になります。所要時間が決まっている模試などは、同じ front-matter に `durationMinutes: 120` のように分数を正の整数で指定します。省略時は問題数から目安を表示します。

ステージで `"completion": "tasks"` を指定すると、配布した全課題の合格が修了条件になります。手順の閲覧や知識問題の合格は任意です。

```text
modules/<unit>/
  unit.json              # plannedHours、skills.uses / assesses、reuses（学習フォルダー内の成果物パス）
  references.json        # sourceRefs と教材の使用箇所・環境・レビュー状態・確認した版の内容指紋
  <lesson>/
    <topic>/slides.md    # 従来どおり1 Takeaway、語彙台帳、4〜6枚
    knowledge.md        # アプリで解く知識問題
  tasks/<task>/
    task.json
    README.md           # 課題文と参照リンク (problems が無い課題に必須)
    starter/            # 内容を作業フォルダー直下へ配布
    tests/              # tests/ として配布
    fixed-start/        # 任意。前の実装が壊れていて進めない受講者向けの「固定した開始点」
    hints.md
    private/
      solution/         # starter を上書きした状態で手元のランナーに合格する解答例
      explanation.md
      review.md
      variants/         # 予備の類題 (1 問 1 フォルダー)。空の場合は .gitkeep を置く
        <variant>/      # 中身は課題と同じ形
```

`unit.json` は `{"plannedHours": 3, "skills": {"uses": [], "assesses": ["html-document"]}, "reuses": []}` の形です。スキルとパターンは `packages/content/skills.json`・`patterns.json` に `{ id, title }` で登録します。実行環境は `environments/<id>.json` に `id`・`version`・`requirements` を書きます。requirements は拡張の環境検査と同じ Node.js・npm・Git の版指定 (`min`・`maxMajor`・`majors`) です。Node.js は奇数版 (23 など) に対応しない道具が多いので、`"majors": [22, 24]` のように使える版を並べます。OS・ブラウザー・ライブラリの版もこの台帳に記録します。版を更新する際は ID を新しくし、過去の環境を残してください。

`task.json` の必須項目は `id`（`<ステージ>/<単元>/<課題>`）・`title`・`kind`・`pattern`・`skills`・`runner`・`environment`・`submit`・`review`・`support`・`sources`・`estimatedMinutes` です。

問題つきの課題は、同じ課題の中を 1 問 1 ファイルまたは 1 フォルダーで確認・提出します。`problems` に `{ "id", "title" }` を 1 件以上書きます。`id` は英小文字・数字で始め、英小文字・数字・ハイフンだけです。課題の中で重複しません。書けるのは `static-preview` と、手順が Vitest・TypeScript の runner です。ファイルは ID から決まり、`ts-test` などは `src/<id>.ts` と `tests/<id>.test.ts`、`node-test`・`dom-test` は `src/<id>.js` と `tests/<id>.test.js`、`static-preview` は `src/<id>.html` と `tests/<id>.checks.json` を使う。フォルダー単位では `folder: true` を指定し、編集対象を `src/<id>/` に置きます。`review` は書かなくてよく、読み込み後は空のルーブリックになります。`submit.explanation` と `submit.debuggingRecord` は `false` でよいです。AI の一次レビューは通さず、問題が全部そろった提出を `review_source = 'tests'` で合格にします。合否は手元のテストが通ったという申告で、サーバーはコードを実行しません。

動画のあとに問題を出すには、同じステージの、その単元か前の単元のトピック ID を、全問の `after` に書きます（例 `"after": "1-1-7"`）。レッスン一覧では動画の直後に問題が並びます。`after` が `steps.md` のあるレッスンの最後のトピックを指す場合は、手順ページの直後に問題が並びます。動画のレッスンを完了し、一覧で一つ前の問題を提出すると解けます。最初の問題は動画の完了だけで解けます。類題には `after` を書けません。 この課題には課題文のレッスンを作らず、課題文は VS Code の課題パネルで読みます。問題を提出するとその問題のレッスンが完了し、課題の状態は全問そろったときだけ合格に更新します。

手がかりにする動画は、課題全体または各問題の `refs` に順番どおりに書けます（例 `"refs": ["1-2-3"]`）。動画は `slides.md` のトピック ID です。同じステージではその単元か前の単元を参照できます。前提をさかのぼってたどれる別のステージは、`devlab-ts-ch01:1-2-3` のように先頭に `<ステージslug>:` を付けて指定します。空文字、同じ一覧での重複、その問題の `after` と同じ動画、類題の `refs` は使えません。

問題つきの課題には `README.md` を置きません (置くと検査で止まります)。問題文、例、その問題の条件 (テスト・oxlint・型の確認で検出できないものだけ) は、各問題ファイルの先頭に `// 問N` で始まるコメントの塊として書きます。共通のルール・進め方・教材の URL はコメントに書きません。参照元は `task.json` の `sources` から表示します。手がかりは `refs` に書きます (類題では使えません)。`references.json` の出典の対応先は従来どおり `tasks/<課題>/README.md` です。

`problem-hints/<問題ID>.md` に、問題ごとの公開ヒントを Markdown で書けます。課題パネルの「この問題のヒント」で読め、開いても支援の記録に残りません。画像と OS 別ブロック (`:::os`) は使えず、類題には置けません。解放条件と閲覧記録がある課題全体のヒントは `hints.md` に書きます。

- `submit`: `files`（相対glob）、`explanation`、`debuggingRecord`。自力・統合・確認は説明必須、修正は修正記録必須です。
- `review`: `rules` に適用するコーディング規則 `{ id, required }`、`rubric` に課題固有の項目 `{ id, criterion, required }`、`escalateWhen` に人に回す追加条件 (`optional-unmet`・`major-finding`) を書きます。必須の項目は `rules` と `rubric` を合わせて1つ以上要ります。`criterion` は「関数名が戻り値の意味を表している」のようにコードを見て当否を決められる文にし、「1〜5で採点」のような尺度や問いにしません。

  `review.rubric` の各項目には、AI が「満たさない」を付けたときに受講者に見せる `guide` を任意で書けます。`title` は「〜する」の形の短い見出し（40文字以内）、`problem` は提出の問題点をファイル名や行番号を挙げずに述べる1文（200文字以内）、`why` は問題になる理由（400文字以内）です。

  任意の `example` は、課題と別の題材を `context`（60文字以内）に書き、同じ題材で直す前の `ng` と直した後の `ok` を比べます。コードはそれぞれ1〜20行、1行120文字以内です。解答例のコードを写さないでください。`content:check` は類題も含めて `problem`・`why`・`ng`・`ok` を `private/solution/` と照合します。
- コーディング規則の正本は [coding-rules.md](coding-rules.md) (プログラム共通) と `stages/<slug>/coding-rules.md` (ステージの追加分) です。課題が指せるのは共通の規則と自分のステージの規則だけで、導入より前の課題では必須にできません。後のステージでも使う規則は共通の規則に書きます。書式は coding-rules.md の冒頭を参照してください。
- `support`: `hintLevels`（ヒントの段数）と `solutionUnlock`（取り組み中に解答例を開ける条件）。解答を「隠す」より「出す順番」を決める項目で、種別ごとに書ける値が決まっています（07 §8。判定は `@stella/shared/tasks/help` の `TASK_HELP_POLICIES`）。

  | 種別 | `solutionUnlock` | ヒント | 合格後 |
  | --- | --- | --- | --- |
  | 基礎・接続 | `after-hints`（ヒントを最後まで開いた次の段で解答例）か `passed` | 開ける | 解答例と解説を自動で開く |
  | 自力・修正 | `attempts-or-passed`（決まった回数の挑戦のあとか合格後）か `passed` | 開ける | 解答例と解説（別解・選び方の理由） |
  | 統合 | `passed` | 0段（取り組み中は仕様・状態見本・API 契約だけ） | 解答例（とレビューの所見） |
  | 確認A・B | `passed` | 0段（公式ドキュメントと文法の参照だけ） | 確認Aだけ解答例。確認Bは出さない |

  どの種別でも `never` を選べ、取り組み中も合格後も解答例と解説を出さない（選考の課題など。拡張は解答例・解説の欄を出さない。確認B と同じ見え方）。ヒントを出さないなら `hintLevels` を 0 にする。

  `attempts` は `attempts-or-passed` の回数で、省略すると5回（`SOLUTION_UNLOCK_ATTEMPTS`）です。1回の挑戦は、手元の確認で失敗した1回（環境のエラーは数えない）と、提出1回（相談を含む）です。ほかの条件には書けません。

  アプリ内の AI チャットは廃止し、現在は機能から `support.aiChat` を参照していません。今後の MCP で AI に課題文を渡さない印として使う予定なので、確認A・B などには引き続き `aiChat: false` を書きます。
- `hints.md`: ヒントの段を `## ヒント<番号> <題>` の見出しで分けます。番号は1から順に振り、段の数を `support.hintLevels` とそろえます。段の順は「方針 → 手がかりのコード」で、解答例は書きません（`private/solution/` が最後の段として出ます）。段の中では `###` 以下の見出しとコードブロックを使えます。最初の見出しより前に本文は置けません。ヒント0段の課題は空（かコメントだけ）にします。題は段を開いたときに見出しとして出ます（開く前は「ヒント2」のように番号だけ）。`content:check` が形と段の数を検査します。

  ````markdown
  ## ヒント1 方針

  見出しは `h1` 要素の中の文字です。…

  ## ヒント2 手がかりのコード

  ```html
  <h1>（ここに指定の見出しを書きます）</h1>
  ```
  ````

- `protected`・`toolchain`・`checks`・`static` は拡張用manifestと同じ形です。`.stella/task.json` は生成時に環境要件を解決し、実行に必要な項目だけを取り出します。任意コマンドは定義できません。
- CI と公開の課題 (`"runner": "ci-deploy"`) は、確かめる GitHub Actions のワークフローを `"ci": { "workflow": ".github/workflows/deploy.yml" }` と書きます (必須。ほかの runner には書けません)。パスは受講者のリポジトリの一番上からで、`.github/workflows/` の下の `.yml`・`.yaml` に限り、`submit.files` か `protected` に当たるようにします (提出してレビューで読むか、配布して改変を照合する)。受講者は自分の公開リポジトリに push し、Actions の実行が成功したら拡張に実行の URL と公開先の URL を入力して提出します。提出を受けた API が GitHub の公開 API で、実行が成功で終わったこと・手元と同じコミットの実行であること・このワークフローの実行であることを確かめ、確かめられない・食い違う提出は講師の確認待ちにします (07 §5.5)。課題文には、公開リポジトリにすること・課題フォルダーをリポジトリの一番上にすること・Pages などの公開の設定を書きます。ひな形は `templates/runners/ci-deploy/` です。`content:check` は CI を動かさず、解答例を重ねた配布ファイルにワークフローがそろうことだけを確かめます。

知識問題は各設問の見出しを `### Q1. 設問文` とし、直後に `<!-- kind: single; skills: html-document -->` を書きます。種別は `single` / `multiple` / `boolean`、スキルはカンマ区切りです。選択肢と `<details>` の解答は旧クイズと同じ形で、複数選択の正解は `**A, C** — 解説` と書きます。正誤は `A. 正しい` / `B. 誤り` の2択です。新形式のSRSカードはこの知識問題だけから作り、設問のスキルIDを返します。

選択肢は表示のたびに並び替わるので、他の選択肢を記号や位置 (「A と B の両方」「上記」) で指しません。複数を選ばせたいときは `multiple` にします。単一選択では正解だけが長くならないよう、選択肢の長さをそろえます。`content:check` が前者をエラー、後者を警告で知らせます。

設問に対応する教材を絞るには、`skills:` のあとに任意の `topic:` を追加します。例は `<!-- kind: single; skills: file-save-reopen; topic: t1-new-file, t2-rename -->` です。同じレッスンフォルダー内で `slides.md` を持つトピックのディレクトリ名をカンマ区切りで指定します。省略すると同じフォルダーの全トピックのスライドが対応します。スライドが無い場合は `steps.md` が対応し、手順も無ければ対応する教材はありません。

操作の説明など、時間を空けて思い出す必要のない設問は、`skills:` のあとに `; review: no` を足すと「今日の復習」と「特訓」の対象外になります。`; review: yes` で対象に含めます。`topic:` と `review:` はそれぞれ任意で、順不同で1回ずつ書けます。設問の指定がステージの指定より優先され、両方を省略すると復習対象になります。

`bun run content:check` はスキーマ・台帳の参照・配布ファイルを検査し、解答例を一時フォルダーに組み立てて **拡張と同じ固定ランナー** で実行します。新しい課題は runner ごとのひな形を使います。Node.js の道具を使う課題は `starter/` に固定版の道具を指定した `package.json`・`package-lock.json` と設定を含めてください。lint または整形を行う場合は、ひな形の `task-fields.json` から `"toolchain": 2` を `task.json` に写します。lint は oxlint (`ts-test` は型情報を使う規則も適用)、整形は `bun fmt`、`ts-test` の型の確認は TypeScript 7 で行います。整形用の Bun は拡張の保存領域に初回だけ取得し、全課題で共用します (実行ファイルは約 110 MB)。ひな形と使い方は [`packages/content/templates/runners/`](templates/runners/README.md) を参照してください。`private/`・リンクファイル・依存パッケージの生成物は配布できません。

oxlint の規則と例外は `packages/content/lint/` で runner → ステージ → 単元 → 課題の順に定義します。課題を追加したり規則を変更したりしたら、`bun run --filter=@stella/content lint-configs:generate` で `.oxlintrc.json` を書き出します。類題にも親の課題と同じ設定が入ります。生成物は手で直さず、`content:check` で生成結果との一致を確かめてください。 課題の設定が変わった単元は、[単元の版と内容の指紋](SOURCE_GUIDE.md#単元の版と内容の指紋) の手順に沿って `unitId` の版と `contentHash` を更新します。

開発ラボG 研修の React 課題は `ts-test` を使います。`tsconfig.json` に `.ts` と `.tsx` を含め、`tsc --noEmit` のあとに Vitest と jsdom で画面を確かめます。提出には `src/**/*.ts` と `src/**/*.tsx` を指定し、テストと設定は `protected` に入れます。Hono の課題も `ts-test` を使い、Hono の版は研修の starter と環境台帳に記録します。

課題は D1 の `tasks`、非公開の素材は `task_private` (最新) と素材の内容ハッシュごとの `task_private_versions` (追記だけ)、状態は `task_progress`、コーディング規則は `coding_rules` に投入します。解答例・`private/review.md` (観点とよくある違反)・規則・ルーブリックは AI の一次レビューの入力になり、AI は提出を受け付けた時点の素材の版を読みます。公開APIは一覧の必要項目と許可した bundle だけを返します。ヒント・解答例 (`private/solution/`)・解説 (`private/explanation.md`) は、解放条件を満たした受講者が拡張の課題パネルで開いたときだけ `/api/tasks/help` が返し、開いたことを記録します (提出は「支援付き」になります。罰ではなく記録です)。`private/review.md` はどの条件でも受講者へ返しません。予備の類題 (`private/variants/`) は親の課題の素材に入れず、類題ごとに別の課題として入り、出題した受講者にだけ配ります (下の「予備の類題」)。非公開の素材 (`private/` と `hints.md`) は合わせて配布一式と同じ大きさまでです (D1 の 1 行に収めるため)。

LMS は7状態と「VS Code で開く」を表示します。課題文のレッスンにも同じボタンが出ます (seed が `tasks.lesson_id` で結ぶ)。拡張は学習フォルダー (既定は `~/web-training`。受講者が初回に選ぶ) の `<ステージ>/<単元>/<課題>/` へ準備し、既存のファイルを上書きしません。

`fixed-start/` は任意です。前の課題で作った成果物を使う課題で、その実装が壊れていて先へ進めない受講者に配る一式を置きます。starter の代わりに作業フォルダー直下へ置かれ、tests・`.stella/task.json` と、問題の無い課題の README は通常の配布と同じです。`protected` に当たるファイルは変えられず、この課題の解答例 (`private/solution/`) と同じファイルは置けません。確認A・Bには置けません。課題のフォルダー名を `-fixed-start` で終わらせることもできません (学習フォルダーで開始点のフォルダー名に使うため)。`content:check` は開始点に解答例を重ねて手元のランナーに通ることも確かめます。通常の配布一式と開始点は、それぞれ 1 ファイル 1MiB・合計 1.2MB までです (D1 の 1 行に収めるため。`TASK_BUNDLE_LIMITS`)。開始点を置く課題は `task.json` に `"fixedStart": { "covers": ["<ステージ>/<単元>/<課題>"] }` を書き、開始点が動く実装を含む前の課題を示します。順序から推測しないので必須で、同じステージでこの課題より前の課題だけを書けます (自分自身・重複は不可。開始点の無い課題には書けません)。開始点は bundle に混ぜず D1 `task_fixed_starts` に入り、受講者が拡張のコマンドで求めたときだけ API が返して、使ったことを `covers` と一緒に記録します (その課題と `covers` の課題の、受け取ったあとの提出は「支援付き」になります。開始点を写せば前の課題も出せるためで、受け取る前の提出は変わりません)。手元の合格は修了の判定と分けて記録します。課題文は資料用のテキストレッスンにも載ります。

WindowsとmacOSで手順が違うところは、課題文の `README.md` に OS 別のブロック（`:::os windows` / `:::os macos` … `:::`）を書きます。課題文の無い単元で OS 別の手順が要るときは、手順のページ (`steps.md`) に書きます。書き方と画像の置き方（`<名前>.windows.png` / `<名前>.macos.png`）は [STYLE_GUIDE.md の OS 別の手順](STYLE_GUIDE.md#os別の手順osのルール) です。Web と VS Code は OS のタブで出し、既定は受講者の OS です。

### 予備の類題 (コードの復習)

コードの復習は、同じ問題を解き直させず、同じ実装パターンの別の問題 (類題) を時間を空けて出します (07 §7.2・§7.3)。パターンは `patterns.json` に `{ id, title }` で登録し、単元の基礎課題 (値・条件・境界・組合せ・利用場面を変えた同じパターンの問題群、03 §2) の `task.json` に同じ `pattern` を書きます。台帳に無いパターンと台帳の ID の重複は `content:check` が落とします。確認 B の `pattern` を同じ単元の対応する確認 A と同じ値にしないと、A の合格から 7 学習日後に予定する処理と定着の判定が働きません。

類題は、親にする課題の `private/variants/<類題>/` に 1 問 1 フォルダーで置きます。リポジトリは公開ですが、アプリは出題した受講者にだけ配ります。

```text
tasks/q01-first-page/private/variants/
  v01-profile-page/
    task.json           # id は "<ステージ>/<単元>/v01-profile-page"。pattern は親と同じ
    README.md           # 類題の課題文 (problems が無い類題に必須)
    hints.md            # ヒント (段の数は support.hintLevels とそろえる。0 段なら空)
    starter/
    tests/
    private/
      solution/         # starter に重ねて手元のランナーに合格する解答例
      explanation.md
      review.md
      mutants/          # 典型的な誤答 (1 つ以上)。1 つ 1 フォルダーで、解答例に重ねるファイルを置く
        m01-off-by-one/
          index.html
```

- `task.json` は課題と同じ項目を書きます。`id` は `<ステージ>/<単元>/<類題のフォルダー名>` で、単元の課題・ほかの類題と同じ名前は使えません (学習フォルダーの `<ステージ>/<単元>/<類題>/` に置かれるため)。`pattern` は親の課題と同じにします
- `kind` で使い道が決まります。基礎・接続 (`basic` / `connection`) は**補習の小問題** (支援付きでしか解けなかったパターンに、翌日から 1 日 1 問・3 問出す)、自力・修正・確認A・確認B (`independent` / `debug` / `assessment-a` / `assessment-b`) は**時間を空けた類題と未見の問題** (約 3 日後・約 1 週間後・約 3 週間後、補習のあとの未見の問題) に使います。約 1 週間後は確認Bの代わりなので `assessment-b` を、未見の問題は `assessment-a` を先に選びます。統合 (`integration`) は類題にできません
- ヒント・解答例・解説の解放の条件は、類題の `kind` の方針 (上の表) に従います。説明欄・修正記録の要否も課題と同じです
- 固定した開始点 (`fixed-start/`)・`fixedStart`・入れ子の `private/variants/` は置けません。課題文に教材内の画像は使えません。参照元は親の課題文の参照元が課題文の末尾に付きます (`sources` は単元の `references.json` にある ID を書きます)
- `private/variants/` の直下には類題のフォルダーと `.gitkeep` だけを置けます
- `content:check` は類題も課題と同じく検査し、解答例を拡張と同じ固定ランナーで実行します。類題のパターンが親と違う・`kind` が使えない・必須のファイルが無い・ID が重複している類題は落とします
- 類題には**典型的な誤答** (`private/mutants/<誤答>/`) を 1 つ以上置きます (課題には任意)。中身は解答例に重ねるファイルで、starter・解答例にあるファイルだけを置けます (テスト・設定 (`protected`) は変えられません)。`content:check` は解答例に誤答を重ねて固定ランナーで実行し、どの誤答も不合格になることを確かめます。通ってしまう誤答は、テストがその誤りを見逃しているので、テストか検査を足してください。`env-diagnose` と `ci-deploy` の課題には置けません (手元で受講者のコードを確かめないため)。誤答は受講者にも D1 にも届きません
- 類題を足す PR のレビューとマージが、在庫に入れる人の承認です
- 類題は単元の内容指紋 (`references.json` の `contentHash`) に含まれます。類題を足す・直したら、課題を直したときと同じく `unitId` の版を上げ、参照元を確かめ直してから `contentHash` を更新します (`bun run --filter=@stella/content hash:unit -- <ステージ>/<単元>`)
- seed は類題を課題 (`tasks`) として入れ、`tasks.variant_of` に親の課題 ID を書きます。課題文のレッスンは作らず、ステージの課題一覧・修了の判定には数えません。教材から消した類題は、出題中でも取り下げて別の類題を出し直します
- 在庫が尽きた・尽きそうなパターンは、講師・管理者がレビュー画面の「類題の在庫」タブ (`GET /api/variant-reviews/stock`) で見られます (在庫の数・未見の残りがいちばん少ない受講者・待っている受講者)。補習の小問題は 3 問ずつ消費されるので、多めに置いてください

#### テンプレートから類題を作る

値・条件・境界・組合せ・利用場面だけを変える類題は、1 問ずつ手で書かず、テンプレートとパラメータから作れます (#69)。テンプレートは親の課題の `private/variant-templates/<テンプレート>/` に置きます。

```text
tasks/q01-first-page/private/variant-templates/
  heading/
    params.json         # 類題 1 問ずつの { "name", "values" } の配列
    template/           # 類題 1 問と同じ形
```

```json
[
  { "name": "v01-profile", "values": { "heading": "自己紹介" } },
  { "name": "v02-hobby", "values": { "heading": "好きなこと" } }
]
```

- `template/` の文字のファイルに `{{=キー}}` を書くと、`values` の値に置き換わります。組み込みの `{{=id}}` (類題の ID `<ステージ>/<単元>/<name>`) と `{{=name}}` も使えます。`task.json` の `id` は `"{{=id}}"` にします
- `.json` のファイルでは文字列の値を JSON の文字列の中身として書きます (`"` を逃がす)。数・真偽値はそのまま書くので、`"n": {{=count}}` のように引用符の外に置けます。ほかのファイルは値をそのまま埋めます。画像など文字でないファイルは置き換えずに写します
- `values` に無いキーをテンプレートに書く・テンプレートで使わないキーを `values` に書く (書き間違い)・ファイル名に `{{=…}}` を書くと止まります。`name` は小文字・数字・`-` で、類題のフォルダー名と ID の末尾になります
- oxlint を使う課題では、先に `bun run --filter=@stella/content lint-configs:generate` を実行し、類題のテンプレートにも親と同じ設定を書き出します
- `bun run --filter=@stella/content variants:generate [<ステージ>/<単元>]` で `private/variants/<name>/` に書き出します (同じ名前のフォルダーは丸ごと置き換えます)。書き出した類題も手で書いた類題と同じく `content:check` が検査します (解答例が通る・典型的な誤答が落ちる)。テンプレートの `private/mutants/` に誤答を書けば、類題ごとに誤答も作られます
- 書き出した類題は手で直さず、テンプレートかパラメータを直して作り直します。`content:check` (`variants:generate --check`) は、テンプレートから作り直した結果と食い違う類題を落とします
- テンプレートと書き出した類題は、どちらも PR でレビューしてマージします (在庫に入れる承認は変わりません)。どちらも単元の内容指紋に含まれます
- 書き出した類題の名前は、テンプレートの `generated.json` (台帳) に残ります。`params.json` から外した類題は、次の `variants:generate` が台帳を見てフォルダーごと消します (最後の 1 問を外すときは `params.json` を空の配列 `[]` にします)。テンプレートをやめるときも、先に `params.json` を `[]` にして書き出してからテンプレートのフォルダーを消します (先に消すと台帳も消え、書き出した類題が手で書いた類題として残ります)。台帳に無い類題 (手で書いた類題) は触らず、同じ名前を作ろうとすると止まります。台帳は `variants:generate` が書くので手で直しません

#### AI で類題の下書きを作る

類題の下書きを AI (既定は Claude Opus 5.5) に作らせられます (#69)。手元で実行し、書き出した下書きは手で書いた類題と同じく PR でレビューします。

```bash
bun run --filter=@stella/content variants:draft -- dev-env-basics/u02-first-task/q01-first-page             # 在庫の不足分
bun run --filter=@stella/content variants:draft -- dev-env-basics/u02-first-task/q01-first-page --kind independent --count 2
bun run --filter=@stella/content variants:draft -- dev-env-basics/u02-first-task/q01-first-page --dry-run   # 作るものと依頼だけを表示
bun run --filter=@stella/content variants:draft -- dev-env-basics/u02-first-task/q01-first-page --batch     # Batch API (半額・非同期)
bun run --filter=@stella/content variants:draft -- --collect <batch ID>                                    # Batch の結果を受け取る
```

- 認証は Anthropic SDK の既定 (`ANTHROPIC_API_KEY` か `ant auth login` のプロファイル) です。モデルは `VARIANT_DRAFT_MODEL` で変えられます
- 種別と数を省くと、その課題の在庫 (手で書いた類題とテンプレートで作る類題) が補習 3 問・確認用 3 問に足りない分を作ります (補習は `basic`、確認用は `independent`)。1 回の実行で 20 問までです (丸ごと作る類題は応答の上限に収まるよう 4 問ずつの依頼に分けます)。CI と公開・環境診断の課題の類題は、誤答を手元で確かめられないので誤答を作らせません
- 親の課題に同じ種別のテンプレートがあれば `params.json` に足す値だけを、無ければ類題 1 問を丸ごと作らせます。AI には親の課題一式 (解答例と `private/review.md` を含む)・既存の類題・テンプレート・パターンの題・この節と STYLE_GUIDE の文体の決まりを渡します
- 実行前に入力のトークン数を数えて概算の費用 (直しなしと、すべて 2 回直した場合の最大) を出し、確かめてから作ります (`--yes` で確認を省きます)
- 下書きは教材の一時の複製で検査します (教材の形・解答例が固定ランナーで通る・誤答がすべて落ちる)。落ちたら理由を返して最大 2 回直させ、それでも落ちた下書きは書き出さずに理由を表示します。`package.json`・lockfile・テストや lint の設定ファイルは親の課題と同じものを写します。`.oxlintrc.json` の変更は `packages/content/lint/` で定義し、`lint-configs:generate` で類題にも反映します
- 検査は AI が書いたテスト・解答例・誤答を人が読む前に動かすので、ホストから切り離した **Docker のコンテナー** で動かします (Docker が要ります。無ければ費用がかかる依頼の前に止まります)。コンテナーには検査する一式だけを置いた作業フォルダーを渡し、ホストのほかのファイル (`~/.ssh`・`.dev.vars` など) と API キーなどの環境変数は見せません。権限を落とし (`--cap-drop ALL`)、root 以外で動かし、終わったら捨てます。検査は 2 段で、1 段目は親の課題の `package.json`・lockfile・`.npmrc` だけを置いてネットワークありで依存とブラウザーを用意し、2 段目で AI が書いたファイルを足して **ネットワークなし** で動かします (AI が書いたコードはクラウドのメタデータや LAN に届きません。解答例・誤答で設定ファイルを差し替えることもできません)。イメージは `mcr.microsoft.com/playwright` (`VARIANT_DRAFT_SANDBOX_IMAGE`)、1 段目のネットワークは `VARIANT_DRAFT_SANDBOX_NETWORK` (既定 `bridge`) で替えられます。TLS を中継するプロキシの CA (`NODE_EXTRA_CA_CERTS`) は読み取り専用で渡し、ホストのループバックを指すプロキシと認証情報付きのプロキシは渡しません
- `--batch` は最初の依頼だけを Batch API に送ります (多くは 1 時間以内、最長 24 時間)。受け取りは `--collect` で、受け取ったあとの検査と直しはその場で行います。送った記録は `packages/content/dist/variant-drafts/` に残り、書き出したまとまりもそこに記録するので、`--collect` をやり直しても同じ下書きを二重に書き出しません
- 書き出したあとは、ほかの類題と同じく単元の `unitId` の版を上げ、参照元を確かめ直してから `contentHash` を更新し、`content:check` を通して PR にします。AI の下書きは必ず人が読んでからマージします

### ログインなしで読める単元

VS Code を入れる前に読む単元 (`dev-env-basics` の U00〜U01) は、`unit.json` に `"public": true` を書くと、ログインなしの Web (`/start`) で読めるようになります。単元ごとに付け、レッスンごとには付けません (U00〜U01 は単元全体が導入前に読む内容のため)。

```json
{ "plannedHours": 1, "skills": { "uses": [], "assesses": [] }, "reuses": [], "public": true }
```

- 公開されるのは、その単元のスライドと手順 (`steps.md`) です。知識問題 (`knowledge.md`) はログイン後に解きます。図解は公開の R2 から読めるので、未ログインでも出ます
- 課題 (`tasks/`) は置けません。課題の配布と提出はログイン後の拡張が行うためです。課題の無い単元は `tasks/` を置かなくて構いません
- 置けるのは、前提 (`prerequisites`) が無く、`audience` が `catalog` のステージだけです (いまは `dev-env-basics` だけ)。前提のあるステージの本文は、スキルツリーの霧やロックの向こうにあるので公開しません
- 違反は `bun run content:check` が落とします。`"public"` は `true` / `false` だけを受け付けます
- 印は seed が D1 `lessons.public` に書き、公開 API (`GET /api/public/units`・`GET /api/public/lessons/:id`) だけが読みます。外せば次の seed で公開が止まります。`unit.json` は単元の内容指紋 (`references.json` の `contentHash`) に含まれないので、印を付け外ししても指紋は変わりません

## A. 新しいステージを作る（既定）

### 1. slug を決める

| 項目 | 例 | 使われる場所 |
| --- | --- | --- |
| ディレクトリ名 = slug | `python-basics` | D1 `courses.slug`、安定 UUID、R2 パス |
| 表示名 | Python 入門 | `stage.json` の `title` |
| header | `Python入門` | 各 `slides.md` の front-matter |

slug は後から変えない。変えるとコース UUID が変わり、進捗が切れる。既存の `typescript-basics` と並べて置く。

### 2. ディレクトリを作る

```text
packages/content/stages/<slug>/
├── stage.json
├── CURRICULUM.md          # 任意。構成の正本
└── modules/
    └── <モジュールID>/<レッスンID>/
        ├── <トピックID>/
        │   ├── slides.md
        │   └── assets/
        └── practice.md
```

```bash
mkdir -p packages/content/stages/<slug>/modules
cp packages/content/templates/stage.json packages/content/stages/<slug>/stage.json
```

`stage.json` を埋める。`modules` はディレクトリ名 → セクション表示名。未登録のモジュールはディレクトリ名のまま出る。

`review` は、ステージの確認クイズを「今日の復習」と「特訓」に含めるかを決める任意の真偽値です。format 1 / 2 で使えます。操作の説明など、時間を空けて思い出す必要のないステージには `"review": false` を指定します。省略時は `true` です。format 2 では `knowledge.md` の設問ごとの指定を優先します。

```json
{
  "title": "Python 入門",
  "category": "プログラミング",
  "color": "indigo",
  "description": "未経験からの Python 研修。",
  "header": "Python入門",
  "tenantId": "ses",
  "modules": {
    "m0-orientation": "M0. オリエンテーション"
  }
}
```

`color` は `indigo` / `green` / `amber` / `slate`。`tenantId` はいま seed が `ses` に載せる前提です。

#### スキルツリー用の任意フィールド

ホームのステージマップ（スキルツリー）は、ステージをスキルとして並べます。スキルの解放と見え方は `stage.json` の任意フィールドが決めます。どこまで見えるか（0 歩 = 名前をくっきり表示／1 歩 = full のまま名前をぼかし、アイコンなし・解放条件を表示／2 歩 = 線だけ／3 歩以上 = 出さない）。値は manifest → seed 経由で D1 `stages.prerequisites` / `parent` / `can_do` / `theme` に入り、評価器（`@stella/shared/skill-map`）が読みます。

| フィールド | 型 | 何になるか |
| --- | --- | --- |
| `prerequisites` | slug の配列 | **ハードロック（解放条件）**。挙げたステージを全部クリアするまで、このステージは開けない。見た目の複製 (`appearances`) で扇ごとに前提を分けるときは和集合を書き、組は `appearancePrerequisites` へ |
| `parent` | slug | **線を引く親**。`prerequisites` のうちの 1 つ。ツリーの線・配置・霧の距離はこの 1 本で決まる（1 つの星に線は 1 本しか入らない）。前提が 2 つ以上なら**必須**、1 つなら省略可（その 1 つが親）、表示条件のない島の `granted` では、前提が 0 でも同じ島の `granted` を配置用の親にできる。線の無い前提も解放条件としては効き、ロック中の星の「解放条件」に名前で出る |
| `canDo` | 1 文 | ステージ一覧のカードとツリーのホバーに出す到達説明「このスキルを身につけた人は◯◯ができる」 |
| `theme` | 短い語 | まだ見えていないスキルに、タイトルの代わりに見せるテーマ名。手前の星の「解放条件」に、このステージ名の代わりとして並ぶのもこの語 |
| `audience` | `"catalog"` / `"granted"` | スキルツリーの掲載範囲。省略 = `catalog`（全受講者。Basic = 新18ステージ）。`granted` = Extra。講師・管理者がステージ管理 (`/stages`) の盤面で割り当てたユーザーだけに星が出る |

- `prerequisites` に書けるのは、そのステージの `CURRICULUM.md` に**前提ステージとして散文で明記されているもの**だけです。「推奨」「任意」「想定する受講順」はゲートではないので書きません。書いた瞬間に、前提を終えていない受講者はステージを開けなくなります
- `parent` は「このステージはどのステージの続きとして描くか」です。前提を後から足しても線は動きません（並び順に意味を持たせない）。複製 (`appearances`) を持つステージは `parent` を書けず、`appearancePrerequisites.<扇>` にちょうど 1 つ書いた slug がその扇の親になります
- **1 つの星から出る枝は最大 2 本**です（スキルツリーの見た目）。3 本以上になるなら直列化する。島（資格 / AI）への橋は線を引かないのでこの上限に入れない
- 存在しない slug・自己参照・循環・`parent` の不整合は `bun run content:check`（manifest ビルド）で落ちます
- `canDo` は「〜できる」で終える 1 文。誇張しない（資格のステージで合格を保証しない）
- `theme` はカテゴリ単位でそろえます（ステージごとに凝った名前を付けない）。まだ見えない範囲では同じテーマのスキルが同じ名前で並ぶのが正です。省略するとまだ見えない範囲では `？？？` と表示されます（名前の無いスキルにはしない）
- 前提に挙げられたステージは、依存側が公開中のあいだ **非公開にも削除もできません**（CMS が 409 で止めます）。順序を変えるときは依存側の `prerequisites` を先に外します
- `prerequisites` を省略すると前提なしとして扱われ、Basic で前提なしにできるのは `dev-env-basics` だけです
- **`audience: granted`** (Extra) のステージは seed 後も全員のツリーには出ません。Basic = 新18ステージ、それ以外は Extra (`audience: granted`) です。講師 / 管理者のステージ管理の盤面で受講者を選んで初めて、その人のスキルツリーに出ます。前提を 1 つ以上書き、線の親をたどると catalog のステージに着く必要があります。表示条件の無い島 (`requires: []`) の Extra は前提なしにでき、開発ラボG の 00章のように同じ島のステージからたどれる根になります。catalog のステージが granted を前提にすることはできません。受講開始は従来どおり自己開始です。

### 3. カリキュラムを書いてから教材を置く

ステージごとの `CURRICULUM.md` にモジュール / レッスン / トピックを列す。

- Stella の機能を初めて使うステージは、[06「Stella の機能をどこで初めて教えるか」](../../docs/curriculum/06-m01-beginner-setup-and-basic-operations.md#8-stellaの機能をどこで初めて教えるか)の表に行を足し、使い方動画を用意する。dev-env-basics で教えた機能は説明し直さず、動画と06へリンクする
- トピック分割の判定は **takeaway が 1 文で書けること**
- 語彙台帳は **ステージごとに** 検査する。別のステージの語は前提にならない
- トピック `id` はそのステージの中で一意（別のステージなら `0-1-1` を再利用してよい）

雛形:

```bash
cp packages/content/templates/topic-slides-template.md \
   packages/content/stages/<slug>/modules/<モジュール>/<レッスン>/<トピック>/slides.md
cp packages/content/templates/practice-template.md \
   packages/content/stages/<slug>/modules/<モジュール>/<レッスン>/practice.md
```

`slides.md` の front-matter は必須。`header` は `stage.json` のステージ名に合わせる。

```yaml
---
id: 0-1-1
title: 【トピックタイトル】
takeaway: "【覚えることを1文で】"
introduces: [新しい語]
requires: []
header: "【ステージ名】"
---
```

確認クイズは `## 確認クイズ` の下に、雛形どおり `### Q1.` / `- A.` / `<details>` / `**B** — 解説` で書く。書式が違うと seed が throw する。

図解は `.claude/skills/diagram-design/` に従い、正本は `assets/<名前>.html`、コミットするのは `.svg`。

### 3.5 コード演習を配線する（任意）

VS Code 拡張で解くコード演習は、`stage.json` の `exercises` にレッスンキー（トピック id の先頭 2 節。`1-1-1` → `1-1`）で書く。id は `@stella/shared` の `Assignment.id`。

```json
{
  "exercises": {
    "1-1": [{ "id": "S0-Sql-Ch00-04-select-columns", "title": "演習: 列を選んで取り出す" }]
  }
}
```

manifest がクイズの後ろに `type: "code"` のレッスン（`code-<AssignmentId>` 形式の安定 id）を生やし、seed が assignment 本体を D1 へ upsert する。対応するレッスンが無いキーはビルドで落ちる。SQL 入門（`stages/sql-basics/`）が実例。

### 4. 検査する

```bash
bun run --filter=@stella/content check:ci
bun run --filter=@stella/content materials -- stages/<slug>/modules
```

### 5. ローカル LMS に載せる

```bash
bun run db:seed
bun run --filter=@stella/content upload    # 図解・OS 別の画像・サムネイルをローカル R2 に入れる
```

manifest が `stages/` を全部読むので、`stage.json` を置いたステージは seed に載る。コードの ENTRY_STAGE_SLUG 固定は不要。ローカル seed は各ステージに `seed-learner` を登録する。本番では受講者を LMS 上で割り当てる。

本番 R2 への反映は `main` への push だけでよい（`.github/workflows/deploy.yml` の「Upload course materials」が図解・サムネイルの両方を seed の前に流す）。手元から本番へ直接出したいときだけ `upload:remote`。

### 6. サムネイル（任意）

ステージディレクトリ直下に `thumbnail.webp`（または `.png` / `.jpg`）を置くと、受講者・講師・管理の一覧カードがその画像になる。置かなければ `stage.json` の `color` のストライプ表示のまま。

```text
packages/content/stages/<slug>/thumbnail.webp
```

既存 21 ステージのサムネイルは `scripts/build_thumbnails.py` が生成している。**新しいステージもここに 1 件足して生成する**（画像を手で描かない）。21 枚が 1 つのシリーズに見えることが一覧カードの前提で、レイアウト・書体・トークンはスクリプトが共有している。

```bash
pip install pillow playwright && playwright install chromium   # 初回だけ
python packages/content/scripts/build_thumbnails.py <slug>     # 引数なしですべてのステージ
```

- ステージごとに書くのは `SPECS` の 4 つ（`title` / `title_size` / `subtitle` / `motif`）だけ。eyebrow は `stage.json` の `category`、配色は `color` から引く
- モチーフはステージの中身を 1 つだけ図にする（SQL なら「表から行を取り出す」、科目Aなら「9 分野を 1 つずつ」）。色・線幅・角丸は図解 skin（`.claude/skills/diagram-design/references/style-guide.md`）のトークンに合わせる
- **外部ロゴは使わない。** 技術名は普通名称としての文字表記だけにして、公式ロゴ・ロゴフォント・シンボルマークは持ち込まない。TypeScript（Microsoft）・Python（PSF）・情報処理技術者試験（IPA）などのロゴは、加工や商用利用に許諾が要るうえ、公認教材だという誤認を生む
- 左カラムの文字がモチーフに重なるとスクリプトが落ちる。長いタイトルは `title_size` を下げる
- 書体は Google Fonts から**使う文字だけ**を切り出して埋め込むので、生成時だけ通信する（描画はオフライン）

| 項目 | 規格 |
| --- | --- |
| 縦横比 | 16:9（±2% まで許容） |
| 推奨サイズ | 1600×900 |
| 最低幅 | 800px |
| 上限容量 | 400KB |
| 形式 | `.webp`（推奨） / `.png` / `.jpg` |

- 規格外は `bun run content:check` が落とす（`scripts/check_thumbnails.mjs`）
- 別名にしたいときは `stage.json` の `thumbnail` にステージディレクトリからの相対パスを書く
- R2 のキーは内容ハッシュ入り（`tenant/<tenantId>/stages/<slug>/thumbnail-<hash>.webp`）。差し替えれば URL ごと変わるので、CDN / ブラウザのキャッシュに阻まれない
- 古い世代のオブジェクトは `bun run r2:orphans` の棚卸しに出る（参照されるのは最新の 1 件だけ）
- 反映は `main` への push だけでよい。デプロイが R2 へ流してから seed が D1 を更新する

#### スキルツリーのアイコン（任意）

ステージディレクトリ直下に `icon.svg` を置くと、スキルツリーの星（解放済み・進行中・クリア）の中がそのステージのアイコンになる。置かなければ状態グリフ（★/▶/✨）のまま。ロックの星は 🔒 のまま、霧の星にはサーバが `has_icon` を出さず一括アイコン API にも載せない（アイコンの形はステージの正体を語るため、slug と同じ秘匿ルール）。

```text
packages/content/stages/<slug>/icon.svg
```

- **単色シルエットで描く。** 画面は公開 R2 を `<img>` にせず、認可付き API から取った SVG を CSS `mask-image` + `currentColor` で塗る。SVG 側の色は捨てられ**アルファだけ**が使われる。色をハードコードしない（`fill="currentColor"` / `stroke="currentColor"`）。ライト / ダークは星の文字色差し替えだけで追従する
- **白抜きは効かない。** 黒丸の中に白いチェックを描いても、マスクでは塗りつぶしの円 1 つになる。中の記号は輪郭線で描くか、`fill-rule="evenodd"` で穴を開ける
- `viewBox="0 0 24 24"`、線幅 1.5〜2.2。星の中で 16px（中心の星は 22px）に縮むので、図形は 1〜3 個に絞る
- モチーフはサムネイル（`build_thumbnails.py` の `motif_*`）の「核」を 1 図形に単純化したもの（Git = ブランチ合流、SQL = 行が抜き出る表、科目A = 3×3 の格子）。サムネイルと同じ発想を継承してシリーズ感を保つ。外部ロゴは使わない
- R2 のキーはサムネイルと同じく内容ハッシュ入り（`tenant/<tenantId>/stages/<slug>/icon-<hash>.svg`）で、`upload-materials.ts` がサムネイルと一緒に流す。反映は `main` への push だけでよい

### 7. ドキュメント

- このファイルと [CLAUDE.md](CLAUDE.md) の「現在の状態」
- リポジトリの `AGENTS.md`（seed されるコースの説明）

---

## B. 既存のステージに足す

対象は `packages/content/stages/<slug>/modules/`（TypeScript 入門なら `typescript-basics`）。

1. そのステージの `CURRICULUM.md` に追記する
2. レッスン / トピックディレクトリを作り、節 A と同じ雛形で書く
3. モジュールを新設したら `stage.json` の `modules` に表示名を足す
4. `check:ci` → `db:seed` → 図解があれば `upload`

パスの例（TypeScript 入門）:

`packages/content/stages/typescript-basics/modules/m1-values/l1-variables/t2-const-and-let/slides.md`

---

## 確認チェックリスト

- [ ] `stages/<slug>/stage.json` がある
- [ ] コース一覧に新しいステージと既存の TypeScript 入門の両方出る
- [ ] セクション順がディレクトリ順と一致する
- [ ] 各レッスンがスライド → 手順 (ある場合) → 知識問題の順
- [ ] 図解があるトピックで画像が切れていない
- [ ] 確認クイズが解け、合格点が 80 点
- [ ] 講師ロールで受講者を新しいステージに登録できる
- [ ] CMS で作った別 ID のコースが消えていない

## やってはいけないこと

- 新しいステージのモジュールを `stages/typescript-basics/modules/` や、廃止した `packages/content/modules/` 直下へ置く
- `stage.json` を書かずに modules だけ置く（seed が落ちる）
- 教材本文を CMS だけに書く（次の seed で消える）
- **同じステージ内** でトピック ID を使い回す
- 同じステージ内で同じトピック DIR 名 + 同じ SVG ファイル名を使う（R2 キーが衝突する）
- 生成物の `slides.pptx` / `*.diagram.png` / `dist/` をコミットする（`.svg` はコミットする）
- スライドや `steps.md` に原典名を書く
