# CLAUDE.md

このディレクトリでClaude Codeが作業する際の指針です。作業開始前に必ず読んでください。

## このディレクトリは何か

社内の**未経験エンジニア向け研修教材**です。動画講義(ショート動画)とLMS掲載用のドキュメントの2本立てです。

この教材は `stella` の LMS に配信されます。`packages/content` がその正本で、スライド・ドキュメント・演習はここで書き、LMS へは seed で投入します。ステージは `stages/<slug>/` 単位で、**新しいステージを足すのが既定の手順**です（[ADDING_STAGE.md](ADDING_STAGE.md)）。

原典は [サバイバルTypeScript](https://typescriptbook.jp/)(CC BY-SA 4.0)ですが、**未経験者向けに順序・粒度を再設計した独自教材**であり、原典の翻訳や写しではありません。

## 新カリキュラムの形式

新カリキュラムは `stage.json` の `format: 2` を使います。**単元＝モジュール**、レッスンの下のトピックは従来どおりです。単元直下に `unit.json`・`references.json`・`tasks/`、レッスン直下に `knowledge.md` を置きます。予定時間・環境・スキル・パターンの台帳と書き方は [ADDING_STAGE.md の format 2](ADDING_STAGE.md#新カリキュラムの-format-2)、見本は `stages/dev-env-basics/` にあります。

WindowsとmacOSで手順が違う説明は、問題の `statement` か手順のページ (`steps.md`) に OS 別のブロック（`:::os windows` / `:::os macos` … `:::`）で書きます。課題文の `README.md` は 2026-12 に廃止しました。スライドと動画は OS に依存しない説明にします。ショートカットキーの併記は例外です。書き方は [STYLE_GUIDE.md](STYLE_GUIDE.md#os別の手順osのルール) にあります。

format 2 では `practice.md` を配信しません。実装課題は課題ディレクトリ、知識問題は `knowledge.md` に分けます。課題はすべて問題形式で、1 単元 = 1 課題です (確認A・B も課題ではなく単元の最後の問題)。ヒント・解答例・解説は受講者に出さず、問題文 (何をするか・入力・出力・例・条件) を厚く書きます。問題文は雛形の先頭の行コメントか `statement` に書きます。SQL実践では各問題の `statementFile` で `statements/<問題ID>.md` を指定します。図とMermaidは [執筆ルール](STYLE_GUIDE.md#問題文の図とmarkdown) に従い、原稿とPNGを一緒に管理します。解答例は課題の `private/solution/` で管理し、検査と AI の書き方の確認の参照にだけ使い、公開API・拡張のbundleに混ぜません。まとめ (`doc.md`) は廃止しました (#278)。単元に手順が要るときは、`steps.md` に OS 別の手順や進め方の決まりを書きます。まとめや解説は書きません。参照元は単元台帳に記録します。単元の参照元は、単元の最後のテキストレッスンの末尾に出ます。テキストレッスンが無いときは、最後のスライドの末尾に出ます。ファイル単位の問題コメントの Markdown と Web 用の図は [ファイル単位の問題文](STYLE_GUIDE.md#ファイル単位の問題文) に従ってください。

教材を直したら `bun run content:check` を通します。解答例は拡張と同じランナーで検証します。format を省略したステージは旧形式のまま読み込みます。参照元の対応を整えた単元には、同じ出典表示を加えます。未改訂単元の配信は維持します。

### 開発ラボG の VS Code 演習を作成・改訂するとき

対象は `devlab-ts-ch00`〜`devlab-ts-ch09` です。00章は動作確認、01〜09章は各Qに個別の問1〜20と応用・総合問題、各章末に発展2問があります。06章も1問ずつ配布・提出します。09章Q05の最後は4ファイルを順に扱います。

1. まず「このQで新しく学ぶこと」「前のどの問の結果を、どこで使うか」「どの条件を落とすと結果が変わるか」を決めます。題材や関数名を変えただけの繰り返しや、既出の関数を並べれば終わる総合問題は避けます。1つ前のQだけに寄せず、同じ章の先行Qを問1〜20全体で一度以上使います。
2. 問1〜5は新しい操作を小さく練習します。問6〜10のうち3問以上で同じQの前半を使います。問11〜20はすべて同じQの前問を使い、先行Qがあれば問11〜15のうち3問以上と問16以降のすべてで先行Qの内容も使います。問20は同じQの2問以上と、先行Qのうち異なる2単元以上（1単元しかない場合はその1単元）を組み合わせます。例として01章Q07問20では、名前の整形、得点の範囲、平均の四捨五入を組み合わせて、結果をリテラル型で表します。
3. `task.json` の `problems`、ID（例 `q03-12-half-if-even`）、雛形冒頭の問番号、`after` で決まる学習順をそろえます。雛形の説明の末尾に `// 復習　問3、問8、01章Q02問10` の形で実際に使う問を示します。前のQには章を付けます。その問の `after` を `refs` に入れ、章が異なるときは `devlab-ts-ch01:` のようにステージ名を付けます。習っていない手順を前提にしないでください。答えをコメントで書かせる設問は付けません。
   - 雛形の先頭の問題文は、関数ごとに `引数:`・`戻り値:`・`条件:`・`例:` を行で分けて書きます。1行目は `// 問N` と何をする問題か、2行目は書くものの数です（関数1つだけなら `次の関数を書く。`）。2つ以上書くときは `1. 名前` と番号を付けます。
   - 引数は1つ1行で `引数: count（number）※ 個数。0以上の整数` のように書きます。戻り値は型のあとに `場合 → 返す値` を1行に1つ並べます。Error の文面をテストが確かめるときは、文面も書きます。
   - 雛形に用意されている型は `Shape 型は定義済み（kind で円・正方形・長方形を見分ける）。` の1行にまとめ、見出しにしません。
   - 常体と体言止めでそろえ、同じことを言い直しません。例は1つか2つに絞り、そのまま動く書き方にします。
   - 見本は `stages/devlab-ts-ch03` の雛形です（関数1つは `q03-04`、2つは `q03-15`、型を含むものは `q01-10`、応用は `q05-result`）。`//` の行だけを直しても、受講者の合格の記録は引き継がれます。
4. テストでは、この問題の関数を呼び、条件を1つずつ変えて正常時・境界・別の分岐を検査します。問16以降は少なくとも2通り、問20は少なくとも3通りの入力や状態を試します。型だけを学ぶ問題は異なる条件の型検査を用意し、総称型は関数ごとにシグネチャと2つ以上の具体化を確かめます。コールバックは順位や値が変わる関数も渡し、並行処理は応答を返す順をテスト側で制御します。指定構文が到達目標なら問題文で明示し、必要な部分だけを構文木で検査します。見逃しやすい誤答は `private/mutants/` に残します。
5. `bun run --filter=@stella/content check:devlab` で全章の雛形・解答・テスト・復習先・出題順を検査します。検査は `bun run content:check` にも入っています。前のQとのつながりは、復習先の解答と、この問で雛形に書き加える操作を照合します。たとえば `switch`、分割代入、`keyof`、型の `typeof`、`fetch` は、その単元の主題をどの問で改めて使ったかも確認します。主題の定義は `scripts/lib/devlab-progression.ts` の `focus` にあります。雛形に対して解答で増えた操作（同種は2回まで）の中央値が5問ごとに伸びること、次の区間で各問の操作数が前の区間の中央値の3分の2を下回らないことを確認します。操作数は難易度の目安です。検査を通す目的で処理や参照を増やさず、前問で得た結果が後の判断に必要か、正しい別解が通るかを人が確認します。

教材更新時には `references.json` の単元の版と内容の指紋も更新します。移行0126は今回の改訂に限り、適用時点で存在する対象課題の最初の版変更で既存の合格を引き継ぎます。今後の改訂時は通常の問題ごとの指紋で判定するため、既存の合格に影響する変更は移行方法も検討してください。

## 教材の単位(3層)

粒度の定義がこの教材の設計の中心です。**モジュール / レッスン / トピック**の3層で構成します。

| 層 | 定義 | 目安 | 成果物 |
| --- | --- | --- | --- |
| モジュール | 旧形式の大テーマ、新形式の単元 | ステージごとに構成する | — |
| レッスン | LMSの1回分・演習の単位 | 3〜5トピック | 動画 (`slides.md`)・`knowledge.md`・課題。手順 (`steps.md`) は必要な単元だけ |
| **トピック** | **ショート動画1本 = 覚えることが1つ** | 2〜3分 / 4〜6スライド | `slides.md` |

**トピック分割の唯一の判定基準は「Takeaway が1文で書けること」**です。書けなければ2つに割ってください。タイトルに「と」が入ったら分割のサインです。

## ディレクトリ構成

ステージは `stages/<slug>/` が単位。新しいステージを足すのが既定の手順で、詳細は [ADDING_STAGE.md](ADDING_STAGE.md)。

```
packages/content/stages/<slug>/
├── stage.json     # タイトル・説明・セクション名
└── modules/<モジュールID>/<レッスンID>/
    ├── <トピックID>/
    │   ├── slides.md   # 動画1本ぶんのスライド(必須)
    │   └── assets/     # そのトピック専用の図解(正本は.html、.svgはビルドで生成)
    ├── steps.md        # 手順 (単元に手順が要る場合)
    ├── knowledge.md    # 知識問題 (format 2)
    └── practice.md     # 旧形式のハンズオン・演習・クイズ
packages/content/templates/     # 新規作成用の雛形
packages/content/STYLE_GUIDE.md # 執筆ルール(文体・コード例・図解・構成)
```

例: `packages/content/stages/salesforce-dev-basics/modules/m0-orientation/l1-platform/t1-what-is-salesforce/slides.md`

## 語彙台帳 — 前後関係は検査で守る

各トピックの `slides.md` は front-matter に**語彙台帳**を持ちます。

```yaml
---
id: 1-1-2
title: constとletの違い
takeaway: "constは再代入できない、letはできる"
introduces: [const, let, 再代入]   # このトピックで新しく導入する語
requires: [変数, 宣言, 代入]        # 前提として必要な語
header: "TypeScript入門"
---
```

`packages/content/scripts/check_vocab.mjs` が、トピックをパス順(= 学習順)に並べ、**`requires` に「それより前で `introduces` されていない語」があればビルドを落とします**。前後関係は人力レビューではなくこの検査で守ってください。

このパス順は**自然順**です(`src/natural-order.mjs`)。名前の中の数字を数値として比べるので、`m9-...` の次は `m10-...` になります。manifest(LMS のセクション順)・pptx の収録順もこの並びを使います。

- 未導入の語を使いたくなったら、それは**構成の問題**です。語を足すのではなく、トピックの順序を見直してください
- **台帳が見るのは宣言した依存だけ**です。`requires` に書かずにコード例へ未導入の語を混ぜても検出できません。コード例は目視で確認してください

## コマンド

```bash
bun run --filter=@stella/content materials        # 全トピックを pptx 化
bun run --filter=@stella/content materials -- stages/salesforce-dev-basics/modules/m0-orientation/l1-platform   # 一部だけ
bun run --filter=@stella/content check:ci         # 語彙台帳・画像リンク・スライド枚数の検査（CI と同じ）
```

Python 3 と `pip install python-pptx pygments playwright` / `playwright install chromium` が必要。
`bun install` だけでは足りない。

**pptxは差分更新です。** 出力より新しい依存があるトピックだけを作り直します。依存は次の3つで、`-- --force` で無視できます。

- そのトピックの `slides.md`
- そのトピックの `assets/` 配下の全ファイル(`.html` / `.svg` / `.diagram.png` を含む)
- **`scripts/build_pptx.py`** — 見た目の正本なので、触ると全トピックが作り直しになる

`-- --force` はこのpptx側の差分判定だけを無視します。`diagram_export.py` はSVG/PNGそれぞれを自分の出力の新しさだけで判定する独立した仕組みです。図解を強制的に作り直したいときは元の `.html` を編集するか(タイムスタンプが更新される)、`diagram_export.py` 自身を変更してください。

ビルド時、pptxを `packages/content/dist/slides/` にも複製します。出力はすべて `slides.pptx` という同名のため、収録やGoogle Slides等への一括アップロードにはこのフォルダを使ってください。

- ファイル名は **トピックIDを先頭に付けた `1-1-2-const-and-let.pptx` 形式**。`id` は front-matter の値なので、スライドのトピック ID がファイル名の先頭に付きます
- **ファイル名の自然順 = 収録順**です(`10-1-1-...` は `9-...` の後ろ。数字を数値で見ないツールで並べると `1-...` と `2-...` の間に見えます)。IDが衝突するとビルドが落ちます
- 全体ビルド時は `dist/slides/` を作り直します(構成変更で名前が変わった古い出力が残らないように)。対象を指定したプレビュー時は残します

ビルド生成物(`slides.pptx` / `assets/*.diagram.png` / `dist/`)は `.gitignore` 済みです。コミットしないでください。**`assets/*.svg` も生成物ですが、こちらはコミットします**(`slides.md` / `steps.md` が参照する正本のため)。

### 教材動画 (生成と配信)

試験や実務で名前を覚えておく専門用語は、仕組みや実物を見せたあと、動画で初めて名前を出す文に `term` を付けます（`slides.md` の `introduces` を目安に、動画 1 本に 1〜2 個まで）。

schema 2 の各場面には、公開ページを自分で開いて写した引用か撮影素材を `sources` に書き、`video:verify-sources` で引用の存在と説明の根拠を確かめます ([根拠を引用する](VIDEO_GUIDE.md#根拠を引用する))。
引用は `video:source-text` で検査が読む表示テキストを見てから写します。

新しく教える処理は、例の場面でしたいこと (「〜したいと思います」) をイラストで先に見せ、「どうすればよいでしょうか」と問いかけてから、やり方を見せます ([やりたいことから入り、やり方で答える](VIDEO_GUIDE.md#8-やりたいことから入りやり方で答える))。

schema 2 の絵コンテは最上位の `summary` に、動画で見せたことを動画と同じ言葉で 2〜3 項目に分けて書き、最後の自動のまとめに使います（新しいこと・達成の宣言・`brief.goal` の写しは書きません）。

ふだん使いのデスクトップアプリの窓は Windows の `video:capture` で撮り、公開前に写った情報を確かめます ([窓の撮影手順](VIDEO_GUIDE.md#デスクトップアプリの窓を撮る-videocapture))。

動画 1 本のゴールをステージの `CURRICULUM.md` で決め、絵コンテの `brief.goal` に書きます。ゴールは作る側の目標で、画面や読み上げには出しません。冒頭のテーマは自動のタイトルで伝えます。schema 2 の構成と表現は、受講者とゴールに合わせて選びます。題材は実務の場面から選び、たとえ話は実物より分かりやすくなるときだけ使います (2026-11-28、オーナー決定)。詳しくは [VIDEO_GUIDE.md](VIDEO_GUIDE.md) を参照してください。読み上げ文は丁寧な説明にします。

**新方式:** トピックに絵コンテ `video.json` を置くと、スライドを映さず、場面ごとのクリップをつないだ動画を作れます (`bun run --filter=@stella/content video:scenes`)。実際の画面 (`packages/content/clips/`・`packages/content/shots/`) やコード、ローカルの motion、文字とアイコンの図から、内容に合う見せ方を選びます。絵が要るときは、まずコードで描けないかを考えます。Gemini のイラスト (`video:art`・`assets/art/`・`art:`) は、コードで描くより細かい挿絵が要るときだけ使います。動画 1 本に 0 枚がふつうで、使っても 1〜2 枚を目安にします。VS Code の操作は Windows の手元で撮ります。手引きは [docs/video-local-recording.md](../../docs/video-local-recording.md) にあります。書き方と素材の作り方は [VIDEO_GUIDE.md](VIDEO_GUIDE.md)。先に学習設計 (`brief`) を書き、読み上げ文は `video:polish` (既定は Gemini 4 Neon、考える量は `low`) で磨きます。ガイドの抜粋を送り、受け取った修正案と使用トークン数・料金の目安を報告します。`video.json` のあるトピックは、手動の `video:sync` が新方式で作ります。台帳に同じ内容ハッシュの動画があれば作らず、変わったトピックだけ作り直します。Gemini の音声は動画ごと、映像は場面ごとに `dist/video-cache` で使い回します。Gemini は動画 1 本を 1 回で読み、無音の位置で文ごとに切ります。読み上げを 1 文でも直すと音声を作り直し、全場面を描き直します。無ければ収録版 (`screen.*`)、次にスライド版 (`narration.json`) を使います。`video.json` のあるトピックは `video:check` で検査し、使わない `narration.json` は `narration:check` の検査から外します。新方式の字幕は `captions.vtt` に文ごとの読み上げ時刻で書き、プレイヤーが動画に重ねます。画面が暗い文には `<c.on-dark>` を付けます。コードで書くアニメーション (`motion`) はトピックの `motions/<名前>.tsx` に置き、`local:<名前>` で指定します。Remotion のコマの関数を既定にし、複雑な順序は GSAP、多数の粒は Canvas 2D で描きます。実画面のキャプチャは `shots/claude/`・`shots/claude-code/`・`shots/claude-console/`、収録動画は `clips/<組>/` に置き、ブラウザーの枠は素材の `browser` で指定します。`video:studio` は組み込みの motion の確認用です。ローカルの motion (`local:<名前>`) は `video:scenes -- <トピック> --stills --tts fake` で確かめます。以下は旧方式の説明です。

管理者はステージ詳細の構成タブとレッスン画面で、動画の状態 (公開中・前の版を公開中・未作成) と理由を確かめられます。

トピックに台本 `narration.json` を置くと、ナレーション・字幕付きの動画を作れます。旧 it-basics の9トピックと TypeScript の1トピックで検証しました。両ステージの退役に伴い、旧台本は Git 履歴に保存されています。現行カタログでは dev-env-basics の8トピックと html-css-basics の冒頭の4トピックに台本があります。本番の動画は main への push では作りません。手元の PC で作って公開します。

- 台本のルールは [NARRATION_GUIDE.md](NARRATION_GUIDE.md)。読み辞書は `narration/readings.json`
- **台本のあるトピックの `slides.md` (本文・ノート・title・takeaway) を直すと `check:ci` が落ちます** (台本が古くなったため)。台本を直すか、内容が今のスライドに合っていれば `bun run --filter=@stella/content narrate -- <トピックのパス> --accept` で承認してください
- 検査: `bun run --filter=@stella/content narration:check` (`check:ci` に含まれる)
- 手元では最初に `bun run --filter=@stella/content video:tts:setup` を 1 回実行します。Python 3.10〜3.13 と `pyopenjtalk-plus` の wheel を使います。`video:scenes`・`content:video`・ローカルの `video:sync` は、`--tts` を省くと Open JTalk で日本語の音声を合成します。`bun run content:video -- dev-env-basics` の出力先は `dist/video/` です。ffmpeg と Playwright Chromium (`bunx --bun playwright install chromium`) が必要です。読み上げなしで描画を確かめるには `--tts fake` を指定すると仮の音で作れます
- 本番の公開は、デプロイ済みの main と同じ変更のないチェックアウトで行います。対象と TTS の回数を `video:sync --dry-run` で確かめ、`--preview` で `dist/video/` に作ります。リポジトリのルートで `python3 -m http.server -d packages/content/dist/video` を実行し、確認ページで動画と字幕を見ます。同じステージと `--topics` の `video:sync --cached-only` で R2 に上げ、`bun run video:register` で D1 に登録します。詳しくは [教材動画の公開](../../docs/ci-cd.md#教材動画の公開) を参照してください。
- `--preview` は Gemini の回数を台帳の `ttsUsage` に足します。R2 の動画と台帳の公開情報、`dist/video-manifest.json` と本番登録用の `dist/video-manifest.source.json` の書き込みは `--cached-only` のときに行います。`--cached-only` はキャッシュにある音声だけで作り、呼び出しが残っていれば 1 本も上げずに止まります。`video:scenes` で作った音声も同じ `dist/video-cache` に入ります。
- 配信は `bun run --filter=@stella/content video:sync dev-env-basics` でローカル R2 まで確かめられます。本番の声で作るには `--tts gemini` (`GEMINI_API_KEY`) を指定します。本番 R2 に上げる `video:sync --remote` の既定は Gemini です。本番の R2 の設定は [教材動画の公開](../../docs/ci-cd.md#教材動画の公開) を参照します
- `lesson-video/ses/<slug>/<lessonId>/<hash>.mp4` と同名の `.vtt`・`.jpg` を置きます。ハッシュはスライド・台本・読み辞書・CSS・TTS 設定を含み、台帳に3ファイルがあれば生成を省きます。強制作成では内容ハッシュに版の接尾辞を付け、台帳に最新の版を控えます。旧版は残します
- `VIDEO_MANIFEST=$PWD/packages/content/dist/video-manifest.json bun run db:seed` で `lessons.video_path` を更新します。manifest のキーは `<slug>/<トピックID>` です。動画 manifest が無いときは既存の動画を保持し、台本を削除したトピックは動画の参照を外します
- 作る前に Gemini の呼び出し回数を見積もります。新方式も旧方式もトピック (動画) ごとに 1 回で、`dist/video-cache` にある音声は数えません。新方式は音声の検査に落ちたら 1 回作り直し、それでも落ちたら場面の切れ目で 2 つに分けます。追加の呼び出しは事前の回数に含めません。1 日の上限は `VIDEO_TTS_DAILY_LIMIT` (既定 500) です。必要な回数が 1 日の残りを超えるときは、1 本も作らず R2 と manifest に書かずに失敗します。残りは最低 0 回で、必要 0 回なら続けます。実行中に 429 で 1 日の上限に当たったら、その場で止めます。
- この回数は手元の `video:sync` (`--preview` を含む) の呼び出しだけです。`video:scenes` などの手元の `--tts gemini` や、同じ API キーの別用途 (清書・イラスト・チュートリアル) は数えません。台帳が存在しないときは空から始め、取得エラーや不正な台帳が見つかったときは生成前に失敗します。使った回数 (失敗した呼び出しを含む) は、呼び出した時点の太平洋時間の日付ごとに公開 R2 の `lesson-video/state.json` の `ttsUsage` へ足します。計測開始後は、途中で失敗した場合も台帳を一度保存します。音声と場面の映像は手元の `packages/content/dist/video-cache` に残ります。
- 登録時は付帯ファイルと今のチェックアウトの教材指紋が一致し、どちらにも未コミットの教材変更がないことを確かめてから、R2 の教材指紋と照合します。一致時だけ `packages/shared/scripts/register-lesson-videos.ts` が既存レッスンの動画列を更新します。デプロイ完了後に登録を再試行します。チェックアウトや教材を替えたら `--cached-only` から作り直します。一部のトピックが失敗しても、manifest ができていれば、できた動画は登録し、失敗理由は `lessons.video_issue` に記録します (管理者の画面に表示)。deploy の seed は動画 manifest を渡さず、台本のある既存レッスンの動画を保ちます
- レッスンは「動画」を既定とし「スライド」へ切り替えられます。字幕は既定でオン。受講者のレッスン画面では動画を 9 割まで見るとレッスンが完了になります。公開単元の slides は `/start` でも再生でき、進捗は記録しません
- 収録済みの動画は、トピックの `slides.md`・`narration.json` と同じ場所に `screen.mp4`・`screen.vtt`・`screen.jpg` をそろえてコミットします。Git LFS は使いません。
- 3ファイルがあれば収録版を優先し、TTS とスライド撮影を省きます。一部だけあると `narration:check` と動画生成がエラーになります。
- 収録版は3ファイルの中身から配信ハッシュを作り、`dist/video/` へのコピー後は既存の `video:sync`・seed で配信します。
- 字幕は `screen.vtt` で渡し、動画には焼き込みません。収録版にも `narration.json` が必要で、無ければ `narration:check` と動画生成がエラーになります。
- `screen.*` を足す・撮り直すと単元の内容指紋が変わるので、`references.json` の版と `contentHash` を更新します。

## 絶対に守るルール

1. **1トピック = 1 Takeaway を崩さない** — スライドを足したくなったら、まずトピックを割れないか考えてください。「関連情報」は Takeaway を強化する枠(図解 or 失敗例)1つだけに収めます。詰め込みは粒度の設計を壊します。
2. **語彙台帳を必ず更新する** — トピックを追加・移動・改稿したら `introduces` / `requires` を更新し、`bun run --filter=@stella/content materials` で検査を通してください。
3. **参照元と必要な帰属表示を教材に残す** — [新設計05](../../docs/curriculum/05-sources-and-attribution.md)に従い、台帳 `sources/registry.json` と単元の `references.json` に資料・使用箇所・対象環境・利用方法を記録します。トピック・手順・知識問題の front-matter は `sourceRefs`、課題の `task.json` は `sources` でIDを指定します。解説・課題の近く、単元末尾、IDEに出典を載せます。一覧の表示（知識問題と課題文の例外を含む）は [SOURCE_GUIDE.md の「配信と履歴」](SOURCE_GUIDE.md#配信と履歴) に従います。引用・転載・改変では条件と必要な表示も確認します。技術のトップページだけを根拠にしません。詳細は [SOURCE_GUIDE.md](SOURCE_GUIDE.md)。新形式は参照元の記録・整合性の検査が初回公開から必須、旧形式は新規・内容改訂の単元から必須、未改訂単元は警告です。
4. **`STYLE_GUIDE.md` に従う** — 文体、コード例の書き方、構成のルールがすべて定義されています。新規作成・修正の前に読んでください。
5. **図解は `.claude/skills/diagram-design/` の規約に従う** — 型を選び、テンプレートから作り、出力前チェックリストを通してください。配色・寸法の正本は `references/style-guide.md` です。

## 変更時の検証

スライドを編集したら、必ずビルドが通ることを確認してください。次の6つが自動で検査されます。

| 検査 | 守るもの |
| --- | --- |
| 語彙台帳(`check_vocab.mjs`) | トピック間の前提依存・語の重複導入 |
| **スライド枚数(4〜6枚)** | 1トピック1テーマの粒度 |
| **`steps.md` / `practice.md` の画像** | LMSドキュメントの図解のリンク切れ |
| 図解トークン(`lint-skin.py`) | 配色・書体・4pxグリッド・viewBoxがskinの範囲内か |
| 図解のはみ出し(`diagram_export.py`) | `<text>` が `<rect>` / `<circle>` / `<ellipse>` の枠・viewBoxをはみ出していないか |
| pptx生成(`build_pptx.py`) | スライドの図解の実在 |

```bash
bun run --filter=@stella/content materials
```

図解を追加・修正した場合は、そのトピックだけを検査できます。`<rect>` / `<circle>` / `<ellipse>` で描いた枠からのはみ出しはビルドが自動で検出しますが、`<path>` で描いた枠(外接矩形が意味を持たない任意形状)は対象外です。`<path>` を使う複雑な図は、生成された `.diagram.png` を目視で確認してください。

```bash
python .claude/skills/diagram-design/lint-skin.py packages/content/stages/<slug>/modules/<path>
python packages/content/scripts/diagram_export.py packages/content/stages/<slug>/modules/<path>
```

## 現在の状態

教材は `stages/<slug>/modules/` が正本です。新18ステージ・残す9ステージ・あとから足した24ステージの計51ステージがあります。SQL実践の `sql-select` から `sql-practice` までは全10ステージ・63単元・実技450問で、`db` のフォルダー問題として `src/<問題ID>/answer.sql` を配ります。「STELLAの使い方」(`dev-env-basics`) は2.5時間・3単元（U00〜U02）・8トピック・課題1つの草稿を持ちます。公開の U00 `u00-start` は学習の流れ、U01 `u01-vscode-setup` は VS Code と STELLA 拡張の準備を扱います。U02 `u02-first-task` は編集・保存・表示と確認・提出を扱います。次の `html-css-basics` では U00 `u00-files` でファイル作成・名前変更、U01 `u01-check-a` でファイル操作の確認Aと確認Bを扱います。確認Aと確認Bは、課題ではなく単元の最後の問題として続けて解きます。相対リンク、ターミナル、Node.js・npm の準備と環境診断、Git のローカルの記録、ローカルサーバーは最初に使う後続ステージの冒頭で扱い、具体的な配置は執筆時（#41）に決めます。ほかの新16ステージは M0 の準備中案内だけを持ち、教材本体は #41 で作成します。見本を持つステージも全体は準備中です。残すステージのうち Python・DevOps・ネットワーク運用・Kubernetes・Terraform も準備中です。Anthropic認定資格の島は「Claude の基礎と API 開発」(`claude-developer-foundations`、コード問題38問) →「Claude Developer 実務一問一答」(`claude-developer-practice`、試験ガイド v1.1 の24項目×3問の72問) →「Claude Developer 模擬試験」(`claude-developer-mock-exam`、予備演習と120分70問) の3ステージです。前提はこの順です。開発ラボG の島の Extra は、選考の課題 第1部を章ごとの `devlab-ts-ch00`〜`devlab-ts-ch09` に分けています。01〜09章の問題は、番号 (q01 など) ごとの単元の `tasks/qMM/` に置きます。01〜09章では同じ単元の動画のあとに、問番号の順に解きます。発展問題は 01〜09章のステージの最後の単元 `u100-extra`（`tasks/extra/`）に置き、章の修了に数えます。準備中は計23ステージです。

Basic で唯一の前提なしステージは `dev-env-basics` です。このステージには前提を追加しないでください。Extra は前提が 1 つ以上必要ですが、表示条件の無い島 (`requires: []`) の Extra は前提なしにできます。開発ラボG の 00章の前提は `dev-env-basics` (STELLAの使い方) です。新18ステージの slug・前提・線の親・カテゴリは `docs/curriculum/07-stella-adoption-redesign.md` §3.1・§3.4 が正本です。本土のカテゴリは基礎・フロントエンド・バックエンド・フルスタックです。解放は全前提の AND、線と枝数は `parent` 1 本で決まります。どの星からも枝は最大2本です。 開発ラボG の研修 (`devlab-training`) は 09章 (`devlab-ts-ch09`) のクリアが前提で、課題 (00〜09章) を終えるまで表示されない (2026-12 オーナー決定。以前は前提なしで、割り当てだけで始められた)。

Basic = 新18ステージ、それ以外は Extra (`audience: granted`)。講師・管理者がステージ管理 (`/stages`) の盤面で割り当てた受講者にだけ出ます。Python は独立した島です。AWS資格・Anthropic認定資格・Salesforce案件・Python は `dev-env-basics` クリアで現れる島で、DevOps は `python-basics` クリアで現れ、開発ラボG は条件なしです。いずれも割り当てが必要です。表示条件は `@stella/shared/skill-map/islands` に定義します。Git の独立したステージは退役し、Git の練習は新しいステージへ分散します。複製を扱う機能は維持していますが、現行カタログに複製するステージはありません。

退役した19ステージ、2026-10 に退役した AI駆動開発の島の6ステージ、2026-12-03 に島ごと退役した C# の基礎 (`csharp-foundations`、#428)、2026-12-04 に島ごと退役した基本情報技術者試験の2ステージ (`fe-kamoku-a`・`fe-kamoku-b`) の教材ディレクトリは削除し、seed の `RETIRED_STAGES` が安定 UUID のステージと関連データを削除します。引き継ぐ6つの slug をこの一覧に追加しないでください。実装課題の正本は単元の `tasks/` に置きます。

新18ステージのサムネイルと `icon.svg` は `scripts/build_thumbnails.py` の `SPECS` から生成します。24×24 のアイコンは単色シルエットです。外部ロゴは使いません。画像・本文は main への push で R2 と D1 に反映されます。旧 it-basics の動画台本は新教材に流用せず、dev-env-basics の8トピックと html-css-basics の冒頭の4トピックに新しい台本を配置済みです。本番の動画は手元の PC で生成し、R2 にアップロードして D1 に登録します。

残す教材の本文は維持します。新しいステージと教材の追加手順は [ADDING_STAGE.md](ADDING_STAGE.md)、執筆規則は [STYLE_GUIDE.md](STYLE_GUIDE.md) を参照してください。

## 作業の進め方

レッスン単位で作業し、モジュールごとにコミットしてください。全体に一括で及ぶ変更は、スクリプトで処理してから全ビルド検証を行ってください。

トピック / レッスン / 新しいステージの足し方は **[ADDING_STAGE.md](ADDING_STAGE.md)** を先に読む。

外部で見つけたテーマを教材にするか迷うとき、およびステージの要件（到達目標・スコープ・規模・評価方法）を決めるときは **[THEME_TO_STAGE.md](THEME_TO_STAGE.md)** を使う。カリキュラム（takeaway 一覧）が固まる前に本文を書き始めない。
