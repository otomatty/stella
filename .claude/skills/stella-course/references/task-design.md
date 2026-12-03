# 課題の設計

形式の正本は `packages/content/src/task-schema.ts` (`parseTaskDefinition`)、読み込みは `src/task-content.ts`、書き方の一覧は `ADDING_STAGE.md` の「新カリキュラムの format 2」。ここは、どの種別を選ぶか、既存の問題集をどこで切るか、下書きに何を埋めるかです。

## 種別

考え方は `docs/curriculum/03-repeated-practice-and-assessment.md` です。1 つの実装パターンを繰り返し、前に習ったものとつなぎ、手順を自分で選び、壊れたコードを直し、最後に未見の問題で確かめます。ヒント・解答例・解説は出しません (「支援付き」は 2026-12 に廃止)。支えは厚く書いた問題文で、自力の確認には別の問題を使います。1 単元 = 1 課題で、種別は課題の中の問題の役割です。

`task.json` の `kind` は課題の主な種別で、次のどれかです。

|  kind | 使うとき |
|  --- | ---  |
|  `basic` | 同じ書き方を、値・条件・境界・組合せ・利用場面を変えて繰り返す |
|  `connection` | 前に習った処理や部品を、今の課題へ 1 つ以上つなぐ |
|  `independent` | 処理の選び方を自分で決める。別の題材にする |
|  `debug` | 誤りのあるコードを直す。誤りは starter に置く |
|  `integration` | パックの節目で、既存の画面や機能へ組み込む |
|  `assessment-a` | 未見の確認。公式ドキュメントと文法の参照はしてよい |
|  `assessment-b` | 別問題での定着確認 |

提出の説明欄・記録欄・振り返りは 2026-12 に廃止しました。確認 A・B は課題ではなく、単元の最後の問題として続けて解きます (旧形式の「A の合格から 7 日後に B」はありません。B の合格から作っていた定着 `retained` のスキルの根拠は、束ねた課題では作られません。#433 で扱いを決めます)。
確認 B を、練習した同じ問題の再提出にしないでください。A で自力、B で別の問題、です。

## 既存の教材を分割する

1 つの課題は 1 単元ぶんです。目安は 30〜60 分、同じ書き方の問題なら 5〜10 問です。問題集の「Q01〜Q10 は同じ書き方」なら 1 課題です。書き方 (別のパターン、別の部品、別の runner) が変わるところは、単元を分けます。★ (最初に確認する問題) は、その課題の最初に置きます。確認問題は、単元の最後の問題に置きます。

講師用の解答は `private/solution/` に置きます。検査と、書き方の条件から外れた提出を AI が確認するときの参照に使い、受講者には出しません。講師の追加ケースは、配布する `tests/` に入れます (受講者にも見える)。手元のランナーがこれを実行するので、ここで落とした不合格は提出前に分かります。サーバーは受講者のコードを実行しません。配布していないテストでは合否を付けられません。

修正演習の典型的な誤りは starter に置きます。手元で確かめられる runner の課題には任意で `private/mutants/<誤答>/` を置けます。検査では解答例に重ねると不合格になることを確かめます。

## 問題

課題は配布・修了の単位、問題が確認・提出・記録の単位です。`problems` は必須で、問題は次の 3 種類です。

- ファイル単位。`src/<id>.<拡張子>` と `tests/<id>.test.*` (`static-preview` は `.checks.json`)。問題文は雛形の先頭の行コメント。
- フォルダー単位 (`folder: true`)。`src/<id>/` を編集し、`tests/<id>.test.ts` (Playwright は `.spec.js`) で確かめる。問題文は `statement`。
- 確認だけ (`check: true`)。`tests/<id>.checks.json` で確かめる。環境診断・Git の記録・CI と公開 (`env-diagnose`・`git-record`・`ci-deploy`)。問題文は `statement`、`submit.files` は空。

問題文は「何をする関数か・入力・出力・例・条件」の形で、ヒントなしでも解ける厚さに書きます。ファイル単位は先頭を `// 問N` (HTML は `<!-- 問N ... -->`) で始める行コメントにします。行全体のコメントは指紋と教材の更新の照合に入りません。フォルダー単位と確認だけは `statement` (Markdown、`:::os` 可) に書きます。共通のルール・進め方・教材の URL は書きません。参照元は `task.json` の `sources` から表示します。手がかりにする動画のトピック ID は `refs` に書きます。

動画のあとに問題を出すには、同じステージの、その単元か前の単元のトピック ID を、全問の `after` に書きます（例 `"after": "1-1-7"`）。動画が無い単元では、スライドのトピックも書けます。動画かスライドのレッスンを終え、一覧で一つ前の問題を提出すると解けます。最初の問題は、その前のレッスンの完了だけで解けます。

`task.json` に次を書きます。パスは書きません。`id` からファイルが決まります。

```json
{
  "problems": [
    { "id": "q01-add-tax", "title": "税込価格を返す" },
    { "id": "q02-split-bill", "title": "割り勘" }
  ]
}
```

- `id` は英小文字・数字で始め、英小文字・数字・ハイフンだけ。課題の中で重複しない
- `title` は空でない文字列
- `style` は任意。lint の規則・使う・使わない名前や構文を書き、拡張が機械で照合する。テストが通れば条件から外れても提出でき、外れたときだけ AI が妥当な別解かを確認する (AI が使えないときは試し直したうえで「AI の確認なし」で済み)。確認中も次の問題へ進める。`style` は指紋に入るので、本番に提出のある問題に足すと前の版の提出が数えられなくなる (付ける前に本番の提出を確かめる)
- 合否は手元の申告で、サーバーはコードを実行しない。AI が見るのは `style` から外れた提出だけ

## 1 課題のファイル

```text
tasks/<task>/
  task.json
  starter/               # 受講者に配る。テンプレートの実装は「直した後」なので、穴を空ける
  tests/                 # 配布するテスト。protected
  private/solution/      # starter に重ねるとランナーが合格する
  private/mutants/       # 任意
```

課題文の `README.md`・`hints.md`・`private/explanation.md`・`private/review.md`・`private/variants/` は 2026-12 に廃止しました (置くと検査で止まるものもあります)。

名前を変える・ファイルを消す課題は、`private/solution/.stella-solution.json` に `{ "remove": ["memo.txt"] }` のように元のファイルの相対パスを書きます。
解答例を重ねたあとに削除され、この指定は配布には入りません。誤答でも `private/mutants/<名前>/` の直下に同じ形式で置けます。


### task.json の項目

必須と任意は `parseTaskDefinition` が見ます。scaffold が埋める仮の値 (pattern、skills、sources、45 分の `estimatedMinutes`) は、課題に合わせて直します。`review`・`submit.explanation`・`submit.debuggingRecord` は 2026-12 に廃止しました。

| 項目 | 意味 |
| --- | --- |
| `id` | `<ステージ>/<単元>/<課題フォルダー>`。3 つともフォルダー名と一致させる |
| `title` | 課題の題。画面に出る |
| `kind` | 上の表 |
| `pattern` | `patterns.json` の id。実装パターンの分類 |
| `skills.uses` / `skills.assesses` | `skills.json` の id。使うスキルと、この課題で見るスキル |
| `runner` | `templates/runners/<runner>/task-fields.json` の値。自分でコマンドを書かない |
| `environment` | `environments/<id>.json` の id。テンプレートの `task-fields.json` を写す。単元の `references.json` の `environmentRef` の id と揃える |
| `submit.files` | 受講者が編集し、提出する相対パス。確認だけの問題の課題は空 |
| `problems` | 必須。上の「問題」 |
| `refs` | 任意。課題全体の手がかりの動画のトピック ID |
| `support.aiChat` | 任意。アプリ内の AI チャットは廃止し、現在は機能から参照していない。今後の MCP で AI に課題文を渡さない印として使うため、確認A・B の問題を持つ課題には引き続き `false` を書く |
| `sources` | 単元の `references.json` に、`tasks/<課題>/README.md` (登録用のキー。ファイルは置かない) の使用箇所として書いた参照元 ID と同じ配列 |
| `estimatedMinutes` | 正の数。同じ書き方のまとまりなら 30〜60 を目安にする |
| `protected` | 配布し、改変を照合する設定とテスト。テンプレートの一覧を空にしない |
| `checks.lint` / `checks.format` | テンプレートの値。lint をしない課題だけ `false` にする |
| `static` | `static-preview` だけ。`checks` が 1 つ以上 |
| `ci.workflow` | `ci-deploy` だけ。`.github/workflows/` の下の yml。`submit.files` か `protected` に当たるパス |

`schemaVersion` は教材の `task.json` には書きません。読み込みが 1 を足します。

## フォルダー名

id の各部分は英小文字・数字で始め、続けて英小文字・数字・`.`・`_`・`-` です (`task-schema` が使う形)。ステージの課題は英小文字、数字、ハイフンに寄せ、番号は自然順で並ぶようにゼロ埋めします (`q01`、`q02`、`q10`)。

種別の頭文字は、03 の記号に合わせると後から追いやすいです。基礎 `q`、接続 `c`、自力 `s`、修正 `r`、統合 `t`、確認 A `a`、確認 B `b`。見本の `q01-first-page` がこの形です。


ファイル名は英数字にします。macOS の濁点の正規化で、提出の glob から外れるのを避けます。

## runner

選び方の表の正本は `templates/runners/README.md` です。oxlint の規則は `packages/content/lint/` で定義し、`bun run --filter=@stella/content lint-configs:generate` で書き出します。生成した `.oxlintrc.json` は手で直しません。すべての runner に問題 1 問のテンプレートがあります。

| フォルダー | runner | 主な道具 |
| --- | --- | --- |
| `node-test/` | `node-test` | Vitest |
| `ts-test/` | `ts-test` | TypeScript の型の確認 (tsc) + Vitest + oxlint |
| `dom-test/` | `dom-test` | Vitest + jsdom + Testing Library |
| `http-mock/` | `http-mock` | Vitest + MSW |
| `react-test/` | `react-test` | Vitest + React Testing Library |
| `storybook/` | `storybook` | Storybook の状態見本を Vitest で確認 |
| `api-test/` | `api-test` | Vitest + Hono |
| `db/` | `db` | Vitest + PGlite |
| `e2e/` | `e2e` | Playwright + Vite |
| `next-app/` | `next-app` | Next.js + Playwright |
| `ci-deploy/` | `ci-deploy` | 受講者の GitHub Actions。手元ではテストを動かさない |

Node.js は 22.13 以上の 22 系と 24 系だけ、です。版の上げ方はランナー README の「道具の版を上げる」にあります。課題の中で道具の版だけを上げないでください。環境台帳の ID を新しくし、テンプレートと見本を一緒に更新します。
