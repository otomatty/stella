---
name: stella-course
description: "STELLA のステージ・課題・知識問題を作るスキル。format 2 のステージを新しく書く、単元や課題を足す・直す、既存の研修教材 (Markdown の問題集、PDF、コード) を STELLA の課題に移す・分割する、課題 (task.json、README、starter、tests、解答例、誤答、ヒント、類題) を足す・直す、C# の課題を作る、特定の受講者向けの Extra ステージを作る、といった依頼で使う。"
---

# STELLA のステージと課題 (format 2) を作る

ステージ、単元、課題、知識問題を作る、直す、既存の研修教材から移すときの手順です。
形式の細かい規則は STELLA の文書が正本です。ここに規則の文を写して二重に持たないでください。このスキルは作業の順、判断、どの文書のどこを読むか、よくある誤りを持ちます。

見本のステージは `stages/dev-env-basics/` (format 2) です。課題の定義は `src/task-schema.ts` と `src/task-content.ts`、導入手順は `ADDING_STAGE.md` の「新カリキュラムの format 2」です。

## 0. どこで動いているか

STELLA 本体で動きます。文書は `packages/content/...`、ステージは `packages/content/stages/<slug>/`、検査は `bun run content:check`。

Extra ステージも stella の stages/ に置く。stella は公開リポジトリなので private/ も GitHub で読める。

## 1. ステージの要件を決める

本文の前に `THEME_TO_STAGE.md` で要件を埋めます。到達目標は観測できる動詞で書きます (書ける、直せる、選べる、説明できる)。規模はトピック数で見ます。カリキュラム (takeaway の一覧) が固まる前にスライドを書き始めないでください。

評価は format 2 では課題 (`tasks/`) と知識問題 (`knowledge.md`) です。`THEME_TO_STAGE.md` の「コード演習は javascript / typescript / sql だけ」は、旧形式の QuickJS 演習の話です。format 2 の実行は runner ごとに固定の手順で、テンプレートは `templates/runners/` にあります。

- **Basic**。公開リポジトリのカタログに載るステージ。`audience` は書かないか `catalog`。slug、前提、線の親、カテゴリの正本は `docs/curriculum/07-stella-adoption-redesign.md` の §3.1 と §3.4。Basic の前提の無い根は `dev-env-basics` だけです。ここへ前提を足さないでください。
- **Extra**。`stage.json` の `audience` は `granted`。`category` は `packages/shared/src/skill-map/islands.ts` の島のどれか。`prerequisites` は 1 つ以上、実在する STELLA のステージの slug。退役した slug は使えません。表示条件の無い島 (`requires: []`) の Extra は前提なしにでき、開発ラボG の 00章が該当します。新しい島が要るときは `packages/shared/src/skill-map/islands.ts` に足し、旧画面が本土の扇に混ぜないよう `SKILL_MAP_ISLAND_MIN_TIERS` と Web の `tiers` (`apps/web/src/lib/skill-map-api.ts` の `SKILL_MAP_TIERS`) も上げる。

slug、ステージ名、ファイル名に受講者の名前を入れないでください。R2 のキーと D1 に残ります。

## 2. カリキュラムを先に書く

`packages/content/CLAUDE.md` の 3 層に合わせます。モジュールが単元、レッスンが 1 回分、トピックがショート動画 1 本です。

トピックを割る基準は Takeaway が 1 文で書けることです。書けなければ 2 つに割ります。タイトルに「と」が入ったら、分割を検討します。1 トピックは 4〜6 枚のスライドです。

単元の中の課題は、同じ書き方を繰り返す、前のものとつなぐ、自力、修正、総合、未見の確認、の順に置きます。考え方は `docs/curriculum/03-repeated-practice-and-assessment.md`。課題の切り方は `references/task-design.md`。

## 3. 単元を作る

`ADDING_STAGE.md` の format 2 の木に合わせます。

```text
modules/<unit>/
  unit.json
  references.json
  <lesson>/<topic>/slides.md
  <lesson>/knowledge.md
  tasks/<task>/
```

- まとめ (`doc.md`) は廃止しました (#278)。
- `unit.json` は `plannedHours`、`skills.uses` / `skills.assesses`、`reuses`。スキル ID は `skills.json` に `{ id, title }` で足してから指します。ログインなしで読める単元 (`public: true`) には課題を置けません。
- `references.json` は参照元の使用箇所です。新形式は参照元の記録・整合性の検査が初回公開から必須です。承認待ちはマージ・公開を止めず、`content:check` の警告と CI の要約に出ます。AIは `approved` を付けません。台帳の作り方、`unitId` の版、`contentHash` は `SOURCE_GUIDE.md`。課題や本文を足したら、版を上げ、参照元を確かめ直し、`bun run --filter=@stella/content hash:unit -- <ステージ>/<単元>` の指紋を `contentHash` に書きます。資料の `review` と使用箇所の `reviewStatus` は `draft` までです。`approved` は講師が資料と本文の対応を確かめてから付けます。単元の参照元は、単元の最後のテキストレッスン (課題文など) の末尾に出ます。テキストレッスンが無いときは、最後のスライドの末尾に出ます。
- 参照元の ID 自体は `sources/registry.json`。技術のトップページだけを根拠にしないでください。
- 語彙台帳 (`slides.md` の `introduces` / `requires`) は学習順に検査されます。未導入の語が要るなら、語を足すよりトピックの順を直します。

## 4. 課題を作る

種別、既存教材の分割、`task.json` の項目、フォルダー名は `references/task-design.md`。C# は `references/csharp.md`。

runner を選び、テンプレートから始めます。次の scaffold は `problems` の無い課題の雛形を作ります。`static-preview` と `env-diagnose` にテンプレートは無いので、見本の課題から写します。それ以外は次です。`$SKILL` はこの SKILL.md があるフォルダーです。

```bash
SKILL=.claude/skills/stella-course   # ユーザー全体に入れたものなら ~/.claude/skills/stella-course
node "$SKILL/scripts/scaffold.mjs" task \
  --content packages/content \
  --stages packages/content/stages \
  --stage <slug> --unit <単元フォルダー> --task <課題フォルダー> \
  --runner <runner> --kind <kind> --title "<題>"
```

scaffold は `templates/runners/<runner>/` の `starter/` と `tests/` を課題へ写し、`task-fields.json` から `task.json` の下書きを書きます。`pattern`、`skills`、`sources` は、同じ単元の既存の課題があればその値、無ければ台帳の先頭です。課題の内容に合わせて直します。`README.md`、`hints.md`、`private/solution/` (テンプレートの、テストが通る実装)、`private/explanation.md`、`private/review.md`、`private/variants/.gitkeep` も置きます。既存の課題フォルダーがあるときは何も書きません。oxlint の規則は `packages/content/lint/` で定義します。scaffold のあとに `bun run --filter=@stella/content lint-configs:generate` で `.oxlintrc.json` を書き出し、生成物は手で直さないでください。

問題つきの課題を作るときは README.md を置かず、各問題ファイルの先頭に `// 問N` で始まるコメントを書きます。問題文、例、その問題の条件 (テスト・oxlint・型の確認で検出できないものだけ) を記し、共通のルール・進め方・教材の URL は書きません。手がかりは `task.json` の `refs` に書きます (類題では使えません)。

書いたあとにやること。

1. 例の実装とテストを、その課題の入出力に書き換える。解答例は `private/solution/` に置き、starter に重ねるとテストが通る状態にする。
2. `submit.files` を、受講者が編集するファイルに合わせる。`protected` はテンプレートの設定とテストを残す。
3. 問題の無い課題のルーブリックは、コードを見て当否を決められる文を `criterion` に書く。
4. `hints.md` の段数を `support.hintLevels` とそろえる。確認 A・B と統合は 0 段。
5. 単元の `references.json` に、出典の対応先として `tasks/<課題>/README.md` を足す (問題つきの課題も同じパス)。`sources` とその `sourceRefs` を同じ ID にする。

`task.json` に任意のコマンドは書けません。拡張が runner ごとの固定手順で実行します。

## 5. 知識問題

- まとめ (`doc.md`) は廃止しました (#278)。解答の解説は `private/explanation.md` に書き、ヒント・解答の仕組みで出します。
- 知識問題はレッスンの `knowledge.md`。設問の見出しは `### Q1. 設問文`、直後に `<!-- kind: single; skills: <スキルID> -->`。種別は `single` / `multiple` / `boolean`。選択肢と `<details>` の解答は `ADDING_STAGE.md` の見本に合わせます。正誤は `A. 正しい` / `B. 誤り` の 2 択、複数選択の正解は `**A, C** — 解説`。
- 選択肢は表示のたびに並び替わります。他の選択肢を記号や位置で指さないことと、単一選択で長さをそろえることは `ADDING_STAGE.md` の知識問題の段落に従います。
- 対応する教材を絞るには、設問の注記に任意の `; topic: t1-new-file, t2-rename` を足します。同じレッスンフォルダー内で `slides.md` を持つトピックのディレクトリ名をカンマ区切りで指定します。省略時は同じフォルダーの全トピックのスライドが対応し、スライドが無ければ `steps.md`、手順も無ければ対応する教材はありません。
- 操作の説明など、時間を空けて思い出す必要のない問題は「今日の復習」と「特訓」の対象外にします。ステージ全体には `stage.json` の `"review": false` (format 1 / 2)、個別の設問には `skills:` のあとに `; review: no` を書きます。`; review: yes` で対象に含めます。`topic:` と `review:` は順不同で1回ずつ書けます。設問の指定を優先し、両方を省略すると復習対象です。
- format 2 では `practice.md` を配信しません。実装は課題、知識は `knowledge.md` に分けます。
- Windows と macOS で手順が違う説明は、課題文の `README.md` に `:::os` で書きます。課題文の無い単元で OS 別の手順が要るときは、手順のページ (`steps.md`) に書きます。進め方の決まりもここに置きます。まとめや解説は書きません。スライド、動画、知識問題、ヒントは OS に依存しない文にします。記法は `STYLE_GUIDE.md` の「OS別の手順」。
- 図解は `.claude/skills/diagram-design/` の手順で作ります。人に見せたくない内容は図に入れないでください。図解とサムネイルは公開の R2 に置かれ、slug とファイル名から URL を組み立てられます。

## 6. 検査する

`bun run content:check`。

落ちたら、エラーが指す文書の規則に戻って教材を直します。検査を通すために、テストの期待値を緩める、`protected` からテストや設定を外す、誤答を消す、ということはしないでください。

解答例は、拡張と同じランナーで実行されます。Node 系は `npm ci` をします。C# は .NET SDK 10 の `dotnet test` です。類題の `private/mutants/` は、解答例に重ねると不合格になることまで検査します。

## 7. 受講者に出す

- **Basic**。main への merge で、変わった教材だけが seed されます。
- **Extra**。Basic と同じく main への merge で seed されます。そのあと、講師か管理者がステージ管理 (`/stages`) の星の詳細の「受講者を割り当てる」で受講者に割り当てます (`/stage-grants` は `/stages` へ送るだけ)。割り当てはツリーに出すだけで、受講開始は本人の自己開始です。

## やってはいけないこと

- 解答例、講師用の追加ケース、未出題の確認問題を `private/` の外に置かない。予備の確認は `private/variants/` の類題にし、未出題のまま配らない。
- 受講者の提出物や、個人の学習記録を教材に入れない。
- 人に見せたくない内容を、図解、サムネイル、課題文の画像に入れない。
- 検査を通すために tests や protected を弱めない。
- slug とステージ名に個人名を入れない。
- 既存のスキル `diagram-design` の手順を、ステージの作業で書き換えない。
- 参照元 (`sources/registry.json` の `review`・単元の `references.json` の `reviewStatus`) を `approved` にしない。Claude が書くのは `draft` まで。講師が資料と本文の対応を確かめてから承認する (SOURCE_GUIDE.md の 5。AI の調査・照合を講師の承認として記録しない)。承認待ちはマージ・公開を止めず、`content:check` の警告と CI の要約に出る。AIは `approved` を付けず、講師が後から確かめて承認する。

## よくある誤り

- 旧形式の `practice.md` と `exercises` のまま format 2 の課題を書こうとする。format 2 の実装課題は `tasks/<課題>/`。
- `hints.md` の段数と `support.hintLevels` が違う。確認 A・B にヒントを書く。
- 解答例を starter の中に残す。starter は受講者に配られます。通る実装は `private/solution/`。
- 隠したテストで合否を付けようとする。サーバーはコードを実行しません。落とす条件は、配布する `tests/` に書くか、`private/review.md` に書いて AI と講師の材料にします。
- 課題を足したのに `references.json` と `contentHash` を更新しない。
- C# をトップレベルのステートメントで書かせる。テンプレートはクラスの static メソッドです。詳細は `references/csharp.md`。
