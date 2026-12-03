# runner ごとの課題テンプレート

すべての runner に問題 1 問の雛形を用意しています。VS Code 拡張が runner ごとに実行する固定の手順 (`apps/vscode/src/runner/steps.ts`) に合わせて、Node.js の課題は `package.json`・`package-lock.json`・テストと lint・整形の設定をそろえてある。

| フォルダー | runner | 主な道具 | 環境台帳 | 使う講座 (07 §5.2) |
| --- | --- | --- | --- | --- |
| `node-test/` | `node-test` | Vitest | `node-test-02` | javascript-basics, javascript-data-basics, node-api-basics |
| `ts-test/` | `ts-test` | TypeScript 7 (tsc) + Vitest、型情報を使う lint は oxlint | `ts-test-02` | Extra 講座の TypeScript の課題 |
| `dom-test/` | `dom-test` | Vitest + jsdom + Testing Library | `dom-test-02` | dom-basics, ui-components-basics |
| `http-mock/` | `http-mock` | Vitest + MSW (疑似応答) | `http-mock-02` | http-async-basics |
| `react-test/` | `react-test` | Vitest + jsdom + React Testing Library、Vite | `react-test-02` | react-basics, react-ui-basics, ui-integration-basics |
| `storybook/` | `storybook` | Storybook の状態見本を Vitest (jsdom) で表示・確認 | `storybook-02` | react-basics, react-ui-basics, ui-integration-basics |
| `api-test/` | `api-test` | Vitest + Hono (`app.request()`) | `api-test-02` | node-api-basics, auth-basics |
| `db/` | `db` | Vitest + PGlite (PostgreSQL) | `db-02` | sql-basics, auth-basics |
| `e2e/` | `e2e` | Playwright + Vite | `e2e-02` | ui-integration-basics, nextjs-basics, deploy-ops-basics |
| `next-app/` | `next-app` | Next.js (`next build`) + Playwright | `next-app-02` | nextjs-basics |
| `static-preview/` | `static-preview` | HTML の静的検査 | `static-web-02` | html-css-basics |
| `env-diagnose/` | `env-diagnose` | インストール済みの道具の版 | `diagnose-git-01` | 開発環境の準備 |
| `git-record/` | `git-record` | Git の設定とコミット | `static-web-02` | Git の練習 |
| `ci-deploy/` | `ci-deploy` | GitHub Actions (`node --test`) + GitHub Pages | `ci-deploy-01` | deploy-ops-basics |

| 問題の形式 | runner | 雛形と確認ファイル |
| --- | --- | --- |
| ファイル | `node-test`・`dom-test`・`ts-test`・`static-preview` | `src/<id>.js`・`.ts`・`.html` と、`tests/<id>.test.js`・`.test.ts`・`.checks.json` |
| フォルダー | `api-test`・`db`・`http-mock`・`react-test`・`storybook`・`e2e`・`next-app` | `src/<id>/` と `tests/<id>.test.ts`。Playwright は `tests/<id>.spec.js` |
| 確認だけ | `env-diagnose`・`git-record`・`ci-deploy` | `problems[].statement` と `tests/<id>.checks.json`。提出ファイルは空の配列 |

## 中身

- `starter/` は配布する雛形です。コードを書く問題では修正前の実装を置きます。Node.js を使う課題には固定版の `package.json`、OS ごとの依存を含む `package-lock.json`、テスト・lint・整形の設定も置きます。
- `tests/` は配布する問題ごとの確認です。`protected` でテスト、設定、共通ファイルを保護します。
- `solution/` は修正後の検証用ファイルです。執筆時は `private/solution/` に写し、雛形に重ねて合格を確かめます。
- `task-fields.json` は `runner`・`environment`・`problems`・`submit`・`protected`・`toolchain`・`checks` の下書きです。

## 課題を作る

1. [stella-course の scaffold](../../../../.claude/skills/stella-course/SKILL.md) で問題 1 問の雛形を作り、課題に合わせて問題文・テスト・配布ファイルを直します。ファイル単位の問題文は先頭の `// 問1` (HTML は `<!-- 問1 ... -->`) に、フォルダー単位と確認だけの問題文は `statement` に書きます。
2. フォルダー単位では `src/<id>/` の中が提出対象になります。共有コードは `src/shared/` に置いて保護します。`next-app` ではルートの `app/` が問題フォルダーのページとレイアウトを読み込みます。
3. oxlint の規則は `packages/content/lint/` で定義し、`bun run --filter=@stella/content lint-configs:generate` で `.oxlintrc.json` を書き出します。
4. `bun run content:check` で `private/solution/` を重ねた結果が通ることを確かめます。Node.js の課題では `npm ci` を行い、ブラウザーを使う課題では Chromium も準備します。

## 決めごと

- **Node.js は 22.13 以上の 22 系と 24 系だけ。** 環境台帳の `requirements.node` は `{ "min": "22.13.0", "majors": [22, 24] }`。道具の多くが `^22.13.0 || >=24` のように奇数版 (23) を外しているので、`majors` で偶数の版だけを並べる (`maxMajor` だけでは 23 を通してしまう)。この要件で通る版は、対応環境で入る lockfile の依存の `engines` を満たす。`templates.test.ts` では、Bun の配布がない 32 ビット Windows 専用の任意の依存を除いて確かめる。
- **Node.js の課題の lint と整形は `toolchain: 2`。** `oxlint` 1.93.0 を課題の依存に固定する。Bun の版は拡張に同梱する [道具の定義](../../../../apps/vscode/resources/tools/bun/package.json) で固定する。拡張の保存領域に初回だけ取得し、全課題で共用する (実行ファイルは約 110 MB)。VS Code 拡張は、lint の対象ファイルにある規則を無効にしたり変更したりするコメントを検出し、不合格にする。
- **TypeScript は 7.0.2 に固定。** lint はコマンドの `oxlint --type-aware` で型情報を有効にする。VS Code が学習フォルダー内の設定を読めるよう、生成する `.oxlintrc.json` の `options` は省く。型情報を扱う `oxlint-tsgolint` は 7.0.2007 に固定する。`tsconfig.json` は `protected` に入れ、型の確認 (`tsc --noEmit`) は `src/` と `tests/` を見るので `submit.files` に `src/**/*.ts` を入れる (型を確かめる src/ の .ts をすべて提出する)。`expectTypeOf` は tsc の手順で確かめる (Vitest の実行では何もしない)。
- **結果の形式はテンプレートで決めない。** 拡張が `--reporter=json` と出力先を引数で渡す。設定に `reporters`・`outputFile` を書くと結果を読めなくなる。
- **整形の改行は `endOfLine: "auto"`。** Windows で作ったファイル (CRLF) を「整形が必要」と誤って判定しない。`bun fmt` も `.prettierrc.json` と `.prettierignore` を読む。`.prettierignore` には `package-lock.json` と `.stella/` を指定し、`bun fmt` の対象から外す。
- **画面を開く道具は npm を通さずに起動する。** Playwright の `webServer` は `node node_modules/<道具>/...` で起動する (Windows でも同じ書き方で動く)。待ち受けは `127.0.0.1` に限り、Windows のファイアウォールの確認を出さない。
- **ファイル名は英数字にする。** macOS で濁点の正規化が食い違い、提出の glob に当たらなくなるのを避ける。
- **API は Hono。** `app.request()` でポートを開かずにテストでき、ポートの衝突や Windows のファイアウォールの確認が起きない。API の主教材は Express に決まったが (2026-11-16)、テンプレートは #224 (バックエンド 3 ステージ) で Express に作り直すまでは、表のとおり Hono のままとする。
- **DB は PGlite。** Docker を入れずに PostgreSQL を動かす (07 §5.2)。1 つで約 0.8GB のメモリを使い、作るのに数秒かかるので、空の DB を 1 回作って `clone()` で複製し、テストのファイルは 1 つずつ実行する。
- **Storybook はブラウザーを使わずに確かめる。** 状態見本 (`*.stories.jsx`) を `composeStories` で読み込み、jsdom で表示して `play` の確認を通す。`npm run storybook` で受講者が画面でも見られる。

## CI と公開 (`ci-deploy/`)

受講者は自分の GitHub の公開リポジトリに push し、GitHub Actions の実行が成功したら、拡張に実行の URL と公開先の URL を入力して提出する。拡張は URL の形と、ファイルがコミット済みかだけを確かめる。提出を受けた API が GitHub の公開 API で、実行が成功で終わったこと・同じコミットの実行であること・課題のワークフローの実行であることを確かめる (07 §5.5)。

- `tests/<id>.checks.json` の `workflow` に確かめるワークフローを指定する。テンプレートでは `.github/workflows/deploy.yml` と公開する `site/` を保護する。
- `starter/.github/workflows/deploy.yml` は、`main` への push でテスト (`npm test` = `node --test`) を実行し、通ったら `site/` を GitHub Pages に公開する。外部の action はコミットで固定し、版をコメントと環境台帳の `ci.actions` に残す。権限は既定で `contents: read`、公開の権限 (`pages: write`・`id-token: write`) は `deploy` のジョブだけに渡し、チェックアウトの認証情報は残さない (`persist-credentials: false`)。
- 依存パッケージを持たない (Node.js のテストランナーだけを使う) ので、CI に lockfile と `npm ci` が要らない。依存を足す課題は、ほかのテンプレートと同じく版を固定し、lockfile を置き、ワークフローに `npm ci` を足す。
- 受講者のリポジトリでは、課題フォルダーがリポジトリの一番上になる (Actions は一番上の `.github/workflows/` だけを読む)。課題文に、公開リポジトリにすること・Pages の公開元を「GitHub Actions」にすることを書く。
- 拡張は確認だけの問題で、課題フォルダーがリポジトリの一番上であることと、保護された配布ファイルとワークフローがコミット済みであることを確かめる (CI が動かしたコミットと、レビューするファイルを同じにするため。決定、07 §5.5)。学習フォルダー全体を 1 つのリポジトリにしていると通らないので、課題文に次の手順を入れる。
  1. 課題フォルダーで `git init` し、変更をコミットする (学習フォルダーや単元のフォルダーではなく、課題フォルダーをリポジトリにする)。
  2. GitHub に公開リポジトリを作って push し、リポジトリの設定で Pages の公開元を「GitHub Actions」にする。
  3. Actions の実行が成功したら、その実行の画面の URL (`…/actions/runs/<番号>`) と公開先の URL を控える。
  4. 課題パネルで問題を確認し、2 つの URL を入力する。push のあとに手元を直したら、もう一度コミット・push し、新しい実行の URL を入力する。
- `bun run content:check` は、解答例を重ねた配布ファイルにワークフローがそろうことだけを確かめる (CI は GitHub で動く)。テンプレートのテストが通ることは `templates.test.ts` が `node --test` で確かめる。

## 道具の版を上げる

1. `starter/package.json` の版を書き換え、`starter/` で `npm install --package-lock-only` を実行して lockfile を作り直す。
2. 環境台帳に新しい ID (例 `node-test-03`) を作り、`libraries` を新しい版にする。新しい道具が求める Node.js の版 (`engines`) に合わせて `requirements.node` も見直す。古い台帳は残す (過去の課題の記録が参照する)。`task-fields.json` の `environment` を新しい ID にする。
3. `apps/vscode/samples/<runner>/` の見本も同じファイルに更新し、`bun run test` でテンプレートの検査 (`apps/vscode/src/runner/templates.test.ts`・`samples.test.ts`) を通す。
4. 見本を Extension Development Host で開き、問題の確認が最後まで通ることを確かめる (`apps/vscode/samples/README.md`)。

テンプレートと見本は受講者向けの道具の設定 (oxlint・bun fmt など) に従うので、リポジトリの Biome の対象から外してある。
