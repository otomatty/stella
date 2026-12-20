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
| `steps.md` | レッスン（text、手順）。単元に手順が要る場合 |
| `knowledge.md` の知識問題、または旧形式の `practice.md` の「確認クイズ」 | レッスン（quiz） |

---

## 新カリキュラムの format 2

参照元の作成・旧形式への段階的な適用は [SOURCE_GUIDE.md](SOURCE_GUIDE.md) を参照してください。共通台帳は `sources/registry.json`、使用箇所は単元の `references.json` です。

単元は **モジュール** に対応します。`stage.json` に `"format": 2`・`plannedHours`（正の時間数）・`environment`（環境台帳の ID）を書きます。見本は `stages/dev-env-basics/` です。format を省略したステージは従来の読み込みと seed のままです。

まとめ (`doc.md`) は廃止しました (#278)。単元に OS 別の手順や進め方の決まりが要るときは、`steps.md` に書きます。まとめや解説は書きません。スライドを作らない知識問題だけのレッスンは、`knowledge.md` の先頭の front-matter に `title: 表示名` を書きます。題が無いときは単元の題、それも無いときはレッスンのディレクトリ名を使います。スライドがない場合は、単元とレッスンのディレクトリ名からレッスン ID が決まります。

知識問題で読ませるコードや表は、設問の見出しの下、選択肢の前に書くと、問題の本文として画面に出ます。選択肢と解答の間や、解答と次の設問の間に文を書くとエラーになります。最後の解答のあとには参考情報を書けます。

クイズに付けた `title` は、手順と併設した場合にもクイズの表示名になります。所要時間が決まっている模試などは、同じ front-matter に `durationMinutes: 120` のように分数を正の整数で指定します。省略時は問題数から目安を表示します。

ステージで `"completion": "tasks"` を指定すると、配布した全課題の合格が修了条件になります。手順の閲覧や知識問題の合格は任意です。

```text
modules/<unit>/
  unit.json              # plannedHours、skills.uses / assesses、reuses（学習フォルダー内の成果物パス）
  references.json        # sourceRefs と教材の使用箇所・環境・確認した版の内容指紋
  <lesson>/
    <topic>/slides.md    # 従来どおり1 Takeaway、語彙台帳、4〜6枚
    knowledge.md        # アプリで解く知識問題
  tasks/<task>/
    task.json
    starter/            # 内容を作業フォルダー直下へ配布
    tests/              # tests/ として配布
    private/
      solution/         # starter を上書きした状態で手元のランナーに合格する解答例
      mutants/          # 任意。解答例に重ねると検査に落ちる典型的な誤答
```

`unit.json` は `{"plannedHours": 3, "skills": {"uses": [], "assesses": ["html-document"]}, "reuses": []}` の形です。スキルとパターンは `packages/content/skills.json`・`patterns.json` に `{ id, title }` で登録します。実行環境は `environments/<id>.json` に `id`・`version`・`requirements` を書きます。requirements は拡張の環境検査と同じ Node.js・npm・Git の版指定 (`min`・`maxMajor`・`majors`) です。Node.js は奇数版 (23 など) に対応しない道具が多いので、`"majors": [22, 24]` のように使える版を並べます。OS・ブラウザー・ライブラリの版もこの台帳に記録します。版を更新する際は ID を新しくし、過去の環境を残してください。

`task.json` の必須項目は `id`（`<ステージ>/<単元>/<課題>`）・`title`・`kind`・`pattern`・`skills`・`runner`・`environment`・`submit` (`files` のみ)・`sources`・`estimatedMinutes`・`protected`・`checks`・`problems` です。`review`・`submit.explanation`・`submit.debuggingRecord` は 2026-12 に廃止しました (書いても読みません)。1 単元 = 1 課題で、確認 A・B も課題ではなく単元の最後の問題として置きます (旧形式の「A の 7 日後に B」は廃止)。

課題はすべて問題形式です (2026-12、#428)。同じ課題の中を 1 問 1 ファイル・1 フォルダー・確認だけで確認・提出します。`problems` に `{ "id", "title" }` を 1 件以上書きます。`id` は英小文字・数字で始め、英小文字・数字・ハイフンだけです。課題の中で重複しません。書けるのは `static-preview` と、手順が Vitest・TypeScript の runner です。ファイルは ID から決まり、`ts-test` などは `src/<id>.ts` と `tests/<id>.test.ts`、`node-test`・`dom-test` は `src/<id>.js` と `tests/<id>.test.js`、`static-preview` は `src/<id>.html` と `tests/<id>.checks.json` を使う。フォルダー単位では `folder: true` を指定し、編集対象を `src/<id>/` に置きます。`review` は書かなくてよく、読み込み後は空のルーブリックになります。`submit.explanation` と `submit.debuggingRecord` は `false` でよいです。書き方の条件から外れた提出だけ AI が確認し、問題が全部そろった提出を `review_source = 'tests'` で合格にします。合否は手元のテストが通ったという申告で、サーバーはコードを実行しません。

想定の書き方を照合する場合は、問題の `style` に条件を 1〜20 件書きます。

```json
"style": [
  { "kind": "lint", "target": "prefer-const", "description": "再代入しない変数は const を使います" },
  { "kind": "use", "target": "Math.floor", "description": "分を整数に丸めます" },
  { "kind": "avoid", "target": "Math.round", "description": "最も近い整数への丸めは使いません" }
]
```

- `lint` の `target` は型情報が不要な oxlint の規則名です。`typescript/no-explicit-any` のようにプラグイン名も指定できます。課題の `package.json` とロックファイルに固定版の oxlint を入れます。この規則は課題共通の lint 設定と独立して、その問題の JavaScript・TypeScript に当たります。AI の判断に回したい条件を、同時に課題共通のエラーにも指定すると提出前に止まります。
- `use` と `avoid` は JavaScript・TypeScript の名前、`Math.floor` のようなメソッド呼び出し、`const`・`let`・`for`・`if`・`any` などの構文を照合します。`if-boolean-return` は `if/else` の両方の分岐が反対の真偽値を返す形に当たります。HTML では `main` などの要素名を照合します。フォルダー問題ではその問題の提出ファイルが対象です。確認だけの問題には指定できません。
- `description` は省略できます。受講者に分かる短い説明を書き、問題ファイル冒頭の「条件」または `statement` とそろえます。教材の検査は定義・規則名と `private/solution/` を重ねた解答の照合結果を確かめます。問題文と条件の対応は執筆レビューで確認します。
- 条件は問題の指紋に含まれます。テストが通れば条件から外れても提出でき、AI が妥当な別解か判断します。条件がある課題は VS Code 拡張 0.19.0 以上を使います。


動画のあとに問題を出すには、同じステージの、その単元か前の単元のトピック ID を、全問の `after` に書きます（例 `"after": "1-1-7"`）。レッスン一覧では動画の直後に問題が並びます。`after` が `steps.md` のあるレッスンの最後のトピックを指す場合は、手順ページの直後に問題が並びます。動画のレッスンを完了し、一覧で一つ前の問題を提出すると解けます。最初の問題は動画の完了だけで解けます。この課題には課題文のレッスンを作らず、課題文は VS Code の課題パネルで読みます。問題を提出するとその問題のレッスンが完了し、課題の状態は全問そろったときだけ合格に更新します。

手がかりにする動画は、課題全体または各問題の `refs` に順番どおりに書けます（例 `"refs": ["1-2-3"]`）。動画は `slides.md` のトピック ID です。同じステージではその単元か前の単元を参照できます。前提をさかのぼってたどれる別のステージは、`devlab-ts-ch01:1-2-3` のように先頭に `<ステージslug>:` を付けて指定します。空文字、同じ一覧での重複、その問題の `after` と同じ動画は使えません。

復習する問題も各問題の `refs` に書けます。問題レッスンのIDは `problem-<単元>-<課題>-<問題>` です。例えば `sql-select:problem-u01-first-query-read-table-q01` はSQL超入門の最初の問題です。同じステージでは現在より前の問題、別のステージでは前提をたどれる課題の問題を指定します。復習リンクは進捗を変えません。

課題文の `README.md` は 2026-12 に廃止しました (置くと検査で止まります)。ヒント・解答例・解説も受講者には出さないので、問題文を厚く書きます。ファイル単位の問題は、雛形の先頭に `// 問N` (HTML は `<!-- 問N ... -->`) で始まる行コメントの塊として、何をする関数か・入力・出力・例・条件 (テスト・oxlint・型の確認で検出できないものだけ) を書きます。行全体のコメントは指紋と教材の更新の照合に入りません。フォルダー単位と確認だけの問題は `statement` (Markdown、`:::os` 可、8,000 文字まで) に書きます。共通のルール・進め方・教材の URL は書きません。動画が無い単元でも、問題は `after` に書いたスライドのあとに出ます。参照元は `task.json` の `sources` から表示します。手がかりは `refs` に書きます。`references.json` の出典の対応先 (登録用のキー) は `tasks/<課題>/README.md` と書きますが、ファイルは置きません。


- `submit`: `files` (相対glob)。確認だけの問題では空にします。
- `support.aiChat` は任意です。MCP で AI に課題文を渡さない印として、確認A・B の問題を持つ課題には `false` を指定します。

- `protected`・`toolchain`・`checks`・`static` は拡張用manifestと同じ形です。`.stella/task.json` は生成時に環境要件を解決し、実行に必要な項目だけを取り出します。任意コマンドは定義できません。
- CI と公開の課題 (`"runner": "ci-deploy"`) は、確かめる GitHub Actions のワークフローを `"ci": { "workflow": ".github/workflows/deploy.yml" }` と書きます (必須。ほかの runner には書けません)。パスは受講者のリポジトリの一番上からで、`.github/workflows/` の下の `.yml`・`.yaml` に限り、`submit.files` か `protected` に当たるようにします (提出してレビューで読むか、配布して改変を照合する)。受講者は自分の公開リポジトリに push し、Actions の実行が成功したら拡張に実行の URL と公開先の URL を入力して提出します。提出を受けた API が GitHub の公開 API で、実行が成功で終わったこと・手元と同じコミットの実行であること・このワークフローの実行であることを確かめ、確かめられない・食い違う提出は講師の確認待ちにします (07 §5.5)。課題文には、公開リポジトリにすること・課題フォルダーをリポジトリの一番上にすること・Pages などの公開の設定を書きます。ひな形は `templates/runners/ci-deploy/` です。`content:check` は CI を動かさず、解答例を重ねた配布ファイルにワークフローがそろうことだけを確かめます。

知識問題は各設問の見出しを `### Q1. 設問文` とし、直後に `<!-- kind: single; skills: html-document -->` を書きます。種別は `single` / `multiple` / `boolean`、スキルはカンマ区切りです。選択肢と `<details>` の解答は旧クイズと同じ形で、複数選択の正解は `**A, C** — 解説` と書きます。正誤は `A. 正しい` / `B. 誤り` の2択です。新形式のSRSカードはこの知識問題だけから作り、設問のスキルIDを返します。

選択肢は表示のたびに並び替わるので、他の選択肢を記号や位置 (「A と B の両方」「上記」) で指しません。複数を選ばせたいときは `multiple` にします。単一選択では正解だけが長くならないよう、選択肢の長さをそろえます。`content:check` が前者をエラー、後者を警告で知らせます。

設問に対応する教材を絞るには、`skills:` のあとに任意の `topic:` を追加します。例は `<!-- kind: single; skills: file-save-reopen; topic: t1-new-file, t2-rename -->` です。同じレッスンフォルダー内で `slides.md` を持つトピックのディレクトリ名をカンマ区切りで指定します。省略すると同じフォルダーの全トピックのスライドが対応します。スライドが無い場合は `steps.md` が対応し、手順も無ければ対応する教材はありません。

操作の説明など、時間を空けて思い出す必要のない設問は、`skills:` のあとに `; review: no` を足すと「今日の復習」と「特訓」の対象外になります。`; review: yes` で対象に含めます。`topic:` と `review:` はそれぞれ任意で、順不同で1回ずつ書けます。設問の指定がステージの指定より優先され、両方を省略すると復習対象になります。

`bun run content:check` はスキーマ・台帳の参照・配布ファイルを検査し、解答例を一時フォルダーに組み立てて **拡張と同じ固定ランナー** で実行します。`private/mutants/` の誤答は解答例に重ね、不合格になることを確かめます。新しい課題は runner ごとのひな形を使います。Node.js の道具を使う課題は `starter/` に固定版の道具を指定した `package.json`・`package-lock.json` と設定を含めてください。lint または整形を行う場合は、ひな形の `task-fields.json` から `"toolchain": 2` を `task.json` に写します。lint は oxlint (`ts-test` は型情報を使う規則も適用)、整形は `bun fmt`、`ts-test` の型の確認は TypeScript 7 で行います。整形用の Bun は拡張の保存領域に初回だけ取得し、全課題で共用します (実行ファイルは約 110 MB)。ひな形と使い方は [`packages/content/templates/runners/`](templates/runners/README.md) を参照してください。`private/`・リンクファイル・依存パッケージの生成物は配布できません。

oxlint の規則と例外は `packages/content/lint/` で runner → ステージ → 単元 → 課題の順に定義します。課題を追加したり規則を変更したりしたら、`bun run --filter=@stella/content lint-configs:generate` で `.oxlintrc.json` を書き出します。生成物は手で直さず、`content:check` で生成結果との一致を確かめてください。 課題の設定が変わった単元は、[単元の版と内容の指紋](SOURCE_GUIDE.md#単元の版と内容の指紋) の手順に沿って `unitId` の版と `contentHash` を更新します。

開発ラボG 研修の React 課題は `ts-test` を使います。`tsconfig.json` に `.ts` と `.tsx` を含め、`tsc --noEmit` のあとに Vitest と jsdom で画面を確かめます。提出には `src/**/*.ts` と `src/**/*.tsx` を指定し、テストと設定は `protected` に入れます。Hono の課題も `ts-test` を使い、Hono の版は研修の starter と環境台帳に記録します。

課題は D1 の `tasks`、非公開の素材は `task_private` (最新) と素材の内容ハッシュごとの `task_private_versions` (追記だけ)、状態は `task_progress`、コーディング規則は `coding_rules` に投入します。解答例 (`private/solution/`) は教材の検査と、書き方の条件から外れた提出を AI が確認するときの参照に使います。公開APIは一覧の必要項目と許可した bundle だけを返し、`private/` は受講者へ返しません。非公開の素材 (`private/`) は合わせて配布一式と同じ大きさまでです (D1 の 1 行に収めるため)。

LMS は7状態と「VS Code で開く」を表示します。問題のレッスンにも同じボタンが出ます。拡張は学習フォルダー (既定は `~/web-training`。受講者が初回に選ぶ) の `<ステージ>/<単元>/<課題>/` へ準備し、既存のファイルを上書きしません。


WindowsとmacOSで手順が違うところは、問題の `statement` か手順のページ (`steps.md`) に OS 別のブロック（`:::os windows` / `:::os macos` … `:::`）を書きます。課題文の `README.md` は廃止しました。書き方と画像の置き方（`<名前>.windows.png` / `<名前>.macos.png`）は [STYLE_GUIDE.md の OS 別の手順](STYLE_GUIDE.md#os別の手順osのルール) です。Web と VS Code は OS のタブで出し、既定は受講者の OS です。

フォルダー単位と確認だけの問題では `statement` の代わりに `statementFile` を指定できます。図を付けるときは [問題文の図とMarkdown](STYLE_GUIDE.md#問題文の図とmarkdown) に沿って `statements/<問題ID>.md` に書きます。SQL実践ではこの形式を全問で使い、[図と復習の設計](../../docs/curriculum/08-sql-visual-learning.md) に従って `bun run --filter=@stella/content check:sql` で確認します。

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

### 3.5 VS Code で解く課題を作る（任意）

課題を持つステージは format 2 で作り、課題を単元の `tasks/<課題>/` に置く。手順は [新カリキュラムの format 2](#新カリキュラムの-format-2) を参照。`stage.json` の旧プロパティ `exercises` は廃止済みで、値にかかわらず manifest の検査でエラーになる。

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

## 飛び級テストを設定する

前提のあるステージに、必要な場合だけ `stage.json` の `placement` を追加します。

```json
"placement": {
  "problems": ["前提ステージ/単元/課題#q01"],
  "passRate": 0.8
}
```

- `problems` には前提を再帰的にたどった先の問題を 1〜2 問指定します。課題の `task.json` の `id` と `problems[].id` を `#` でつなぎます。受験者に見える前提から選びます。 `ci-deploy` と `git-record` は指定できません。書き方の条件（`style`）がある問題は、条件をすべて満たした提出だけが受験に数えられます。
- `passRate` は 0〜1 です。省略すると 0.8 になります。
- `placement/quiz.md` に `knowledge.md` と同じ書式で設問を 5 問以上書きます。出題範囲は前提の教材です。クイズ不合格の再受験は 24 時間後です。

クイズとコード問題の両方に合格すると、そのステージを始められます。飛ばした前提のクリアや進捗は付きません。開発ラボG のようにステージを順に公開するコースには設定できません。飛び級テストを廃止するときは `placement` と `placement/` を両方削除します。
