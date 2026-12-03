# 課題の見本 (`.stella/task.json`)

VS Code の Extension Development Host で見本を開きます。ファイル単位・フォルダー単位の問題はファイルを開いて「確認して提出」、確認だけの問題は課題パネルから確認します。

| フォルダー | runner | 問題の形式と確認内容 |
| --- | --- | --- |
| `node-test/` | `node-test` | ファイル。あいさつを返す関数 |
| `ts-test/` | `ts-test` | ファイル。あいさつを返す関数の型と戻り値 |
| `dom-test/` | `dom-test` | ファイル。クリック後のカウンター表示 |
| `first-page/` | `static-preview` | ファイル。HTML 文書の見出しとリンク |
| `http-mock/` | `http-mock` | フォルダー。疑似応答を使った ToDo の取得 |
| `react-test/` | `react-test` | フォルダー。JSX の部品を使ったカウンター |
| `storybook/` | `storybook` | フォルダー。JSX のボタンの状態見本 |
| `api-test/` | `api-test` | フォルダー。ToDo API の応答 |
| `db/` | `db` | フォルダー。DB に保存した ToDo の取得 |
| `e2e/` | `e2e` | フォルダー。ブラウザーでの ToDo 入力 |
| `next-app/` | `next-app` | フォルダー。Next.js のビルドとブラウザーでの操作 |
| `env-diagnose-check-problems/` | `env-diagnose` | 確認だけ。Node.js・npm・Git の版 |
| `git-record-check-problems/` | `git-record` | 確認だけ。学習フォルダーを Git で初期化し、名前とメールを設定して記録をコミットする |
| `ci-deploy-check-problems/` | `ci-deploy` | 確認だけ。GitHub Actions の実行 URL・公開先の URL とコミットを照合する |

`node-problems/` と `html-problems/` は、複数のファイル問題を個別に確認する見本です。`html-folder-problems/` はファイルの新規作成と名前変更、`ts-folder-problems/` は配布テストに加えて受講者が書くテストも実行します。

## 雛形と修正後を確認する

コードを書く見本は、[runner テンプレート](../../../packages/content/templates/runners/README.md)の `starter/` と `tests/` を課題フォルダーの形に並べたものです。最初は要修正です。見本を別の場所にコピーし、同じ runner の `solution/` を重ねてから、もう一度その問題を確認すると合格します。

- Node.js の道具を使う見本は、初回に `npm ci` で依存を準備します。`e2e` と `next-app` は Chromium も取得します。2 回目からは準備を省略します。10 個の見本が `toolchain: 2` で oxlint と bun fmt を実行し、`ts-test` では型も確かめます。
- Git の見本は `<学習フォルダー>/sample/setup/git-record-check-problems/` に置きます。問題を順に選び、学習フォルダーの初期化、ローカルの名前・メールの設定、`notes.txt` と `.gitignore` のコミットを確かめます。
- CI と公開の見本は別の Git リポジトリのルートに置きます。コミット前後に実行 URL と公開先の URL を入れて確認します。公開まで試す場合は自分の公開リポジトリを使い、Pages の公開元を GitHub Actions にして、成功した実行の URL と公開先の URL を入れます。
- `samples.test.ts` と `templates.test.ts` が定義と配布ファイル、HTML・JavaScript・TypeScript や確認だけの問題の実行を検査します。依存の準備から Playwright や Next.js の実行までの確認は Extension Development Host で行います。

見本は拡張の動作確認用です。受講者向けの教材は `packages/content` に置きます。

## Windows・macOS の実機での確認 (Issue #37)

Linux の CI と単体テストでは、Windows・macOS の分岐を OS を差し替えて確かめている。実機では次を確かめ、
OS・Node.js・npm の版と、各見本の初回・2 回目の所要時間を Issue に記録する。

**共通 (Node.js の道具を使う見本 10 個それぞれ):** 直す前は「直すところがあります」、直すと「すべて通りました」になる。2 回目は「依存パッケージの準備」が「準備済み」になる。

**共通 (`ci-deploy-check-problems`):** 自分の公開リポジトリに見本を push し (Pages の公開元を「GitHub Actions」にする)、Actions の実行の URL と公開先の URL を入れて確認・提出する。LMS の講師のレビュー画面で「GitHub の照合: 照合できました」になり、実行と公開先のリンクが開ける。失敗した実行・別のコミットの実行の URL では「提出と食い違います」で講師の確認待ちになる。

**Windows**

- [ ] npm の解決: 公式インストーラー (`C:\Program Files\nodejs`)・nvm-windows・Volta で「開発環境を診断する」が npm の版を出す。実行ログで npm が `node.exe …\npm-cli.js ci` の形で起動されている (`npm.cmd` を使っていない)。
- [ ] PowerShell の実行ポリシーが既定 (Restricted) のままでも動く。
- [ ] 中断: `e2e` か `next-app` の確認中に中断し、タスクマネージャーに `node.exe`・`chrome-headless-shell.exe` が残らない。
- [ ] 時間切れ: `node-test` の `src/q01-greet.js` の中を `while (true) {}` にして確認し、約 3 分で「時間内に終わりませんでした」になり、`node.exe` が残らない (`taskkill /T /F`)。
- [ ] 日本語と空白のパス: `C:\Users\山田 太郎\web-training\課題 1\` のような場所に見本を置いて全部通る。結果のファイル名が相対パスで出て、ユーザー名を含む絶対パスが出ない。
- [ ] 長いパス: 課題フォルダーまで 200 文字を超える深さに `storybook`・`next-app` を置いて通る (`LongPathsEnabled` は既定のまま)。
- [ ] 改行: 提出ファイルを CRLF で保存しても、整形と配布ファイルの照合で要修正にならない。
- [ ] ファイアウォール: `api-test` の `npm start`、`e2e`・`next-app` の確認で、Windows Defender ファイアウォールの許可の確認が出ない。
- [ ] `ci-deploy-check-problems`: Git for Windows の `git.exe` が PATH から見つかる。コミット前は「コミットしていないファイル」、コミット後は通る。`core.autocrlf=true` (Git for Windows の既定) でも、コミット済みのファイルが「変更あり」にならない。Git の無い環境では「Git が見つかりません」になる。

**macOS**

- [ ] npm の解決: Homebrew (`/opt/homebrew/bin/node`)・nvm・公式 pkg で「開発環境を診断する」が npm の版を出す。Dock から起動した VS Code でも Node.js が見つかる。
- [ ] Apple Silicon (あれば Intel も) で `npm ci` が通る (ネイティブ部品 `@rolldown/binding-darwin-*`・`@next/swc-darwin-*`)。
- [ ] 中断・時間切れのあと、アクティビティモニタに `node`・`chrome-headless-shell` が残らない。
- [ ] ダウンロードした Chromium が Gatekeeper に止められずに起動する。
- [ ] `ci-deploy-check-problems`: Xcode Command Line Tools の `/usr/bin/git` と Homebrew の git のどちらでも、コミット前は「コミットしていないファイル」、コミット後は通る。Dock から起動した VS Code でも Git が見つかる。
