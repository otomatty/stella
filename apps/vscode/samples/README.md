# 課題の見本 (`.stella/task.json`)

新しい実行基盤 (`src/runner/`) を手元で試すための見本。Extension Development Host でこのフォルダーを開き、
課題のファイルを開いた状態でコマンドパレットから **STELLA: 課題を確認する** を実行する。

| フォルダー | runner | 試せること |
| --- | --- | --- |
| `first-page/` | `static-preview` | Node.js が無くても動く HTML の確認。最初は見出しが違うので「直すところがあります」になる。`<h1>` を「今日の学習予定」に直して保存すると通る |
| `env-check/` | `env-diagnose` | Node.js・npm・Git の版を、課題の要件 (`environment`) と照合する |

## 問題ごとの確認の見本

| フォルダー | runner | 直し方 |
| --- | --- | --- |
| `node-problems/` | `node-test` | 問1は `left + right`、問2は `value * 2` を返す |
| `html-problems/` | `static-preview` | 問1の body に `<h1>はじめてのページ</h1>`、問2の body に `<p>HTML を学びます。</p>` を入れる |
| `html-folder-problems/` | `static-preview` | `src/q01-plan/memo.txt` を `plan.txt` に変え、`index.html` に `<h1>今日の予定</h1>` を書く |
| `ts-folder-problems/` | `ts-test` | `src/q01-week/week.ts` で 7 日後を返し、同じフォルダーの `other-week.test.ts` に `expect(nextWeek(15)).toBe(22)` を使うテストを書く |

問題のファイルを開き、「確認して提出」でその問題を確認できます。

フォルダー問題は `problems[i].folder: true` で宣言します。提出範囲は `src/<id>/` で、雛形が空のときも配布時にフォルダーが作られます。
配布するテストは `tests/<id>.test.ts` または `tests/<id>.test.js` に置きます。HTML の確認は `tests/<id>.checks.json` を使います。
受講者が書くテストを実行するには、`vitest.config.js` の `include` に問題フォルダーのテストを加えます。共有コードは `src/shared/` に置き、`protected` に含めます。

## runner ごとのテンプレートから作った見本

教材のテンプレート (`packages/content/templates/runners/<runner>/`) をそのまま並べ、提出ファイルだけを「直す前」にしたもの。
Node.js の道具を使う 10 個の見本は `toolchain: 2` で lint (oxlint) と整形 (bun fmt) も確かめる。`ts-test` は TypeScript 7 で型を確かめる。
最初の確認は「直すところがあります」になる。下の「直し方」のとおりに直す (テンプレートの同じファイルが直した後の形) と、すべて通る。

| フォルダー | runner | 直し方 |
| --- | --- | --- |
| `node-test/` | `node-test` | `src/greet.js` の戻り値の名前のあとに「さん」を付ける |
| `ts-test/` | `ts-test` | `src/greet.ts` の引数と戻り値に型を付け、名前のあとに「さん」を付ける |
| `dom-test/` | `dom-test` | `src/counter.js` で、増やした数を `output.textContent` に表示する (lint も要修正になる) |
| `http-mock/` | `http-mock` | `src/todos.js` で、`response.ok` が false ならエラーにする (メッセージに状態コードを含める) |
| `react-test/` | `react-test` | `src/Counter.jsx` のボタンで `setCount(count + 1)` にする |
| `storybook/` | `storybook` | `src/Button.stories.jsx` に、押せない状態の見本 `Disabled` を足す (play で onClick が呼ばれないことを確かめる) |
| `api-test/` | `api-test` | `src/app.js` で、title が空なら 400 と `{ error: "title を入力してください" }` を返す |
| `db/` | `db` | `src/todos.js` の `listOpenTodos` を `where done = false` で絞る |
| `e2e/` | `e2e` | `src/main.js` で、追加したあとに入力欄を空に戻してフォーカスする |
| `next-app/` | `next-app` | `app/layout.jsx` の `metadata` に `title: "ToDo"` を足す |
| `ci-deploy/` | `ci-deploy` | `.github/workflows/deploy.yml` の `deploy` ジョブに `needs: test` を足し、テストが通ってから公開する (下記) |
| `dotnet-test/` | `dotnet-test` | `src/Answers.cs` の `Sum` を n まで足し、`CountUp` で 1 から n を表示する |

`ci-deploy/` はテストを手元で動かさない (GitHub Actions が動かす)。手元の確認は、実行の URL と公開先の URL を
尋ねて形を確かめ、Git でコミット済みかを確かめるだけ。試すときは、見本を別の場所に写して `git init`・コミットし、
「課題を確認する」で URL を入れる (`https://github.com/<owner>/<repo>/actions/runs/<番号>` と `https://…`)。
コミット前は「コミットしていないファイル」、コミット後は「すべて通りました」になる。実際の GitHub への push と
API の照合 (GitHub の公開 API) は手で確かめる (自分の公開リポジトリに push し、Pages を GitHub Actions から公開する設定にする)。

- 最初の確認は `npm ci` をするので、ネットワークが要る。`e2e`・`next-app` はテスト用の Chromium もダウンロードする。2 回目からは「準備済み」で省略される。
- `dotnet-test` は .NET SDK 10 が要る。最初の確認は NuGet からパッケージを取るので、ネットワークが要る。2 回目からは「準備済み」で省略される。
- 定義の正しさとテンプレートとの一致は `src/runner/samples.test.ts`・`templates.test.ts` が確かめる。依存パッケージを入れて動かす確認はネットワークが要るので、この手順で手で行う。

本番の課題は教材リポジトリ (`packages/content`) が正本になり、拡張が受講者の学習フォルダーへ配る予定。
この見本は拡張の動作確認用で、受講者には配らない (VSIX にも入れない)。

## Windows・macOS の実機での確認 (Issue #37)

Linux の CI と単体テストでは、Windows・macOS の分岐を OS を差し替えて確かめている。実機では次を確かめ、
OS・Node.js・npm の版と、各見本の初回・2 回目の所要時間を Issue に記録する。

**共通 (Node.js の道具を使う見本 10 個それぞれ):** 直す前は「直すところがあります」、直すと「すべて通りました」になる。2 回目は「依存パッケージの準備」が「準備済み」になる。

**共通 (`ci-deploy`):** 自分の公開リポジトリに見本を push し (Pages の公開元を「GitHub Actions」にする)、Actions の実行の URL と公開先の URL を入れて確認・提出する。LMS の講師のレビュー画面で「GitHub の照合: 照合できました」になり、実行と公開先のリンクが開ける。失敗した実行・別のコミットの実行の URL では「提出と食い違います」で講師の確認待ちになる。

**Windows**

- [ ] npm の解決: 公式インストーラー (`C:\Program Files\nodejs`)・nvm-windows・Volta で「開発環境を診断する」が npm の版を出す。実行ログで npm が `node.exe …\npm-cli.js ci` の形で起動されている (`npm.cmd` を使っていない)。
- [ ] PowerShell の実行ポリシーが既定 (Restricted) のままでも動く。
- [ ] 中断: `e2e` か `next-app` の確認中に中断し、タスクマネージャーに `node.exe`・`chrome-headless-shell.exe` が残らない。
- [ ] 時間切れ: `node-test` の `src/greet.js` の中を `while (true) {}` にして確認し、約 3 分で「時間内に終わりませんでした」になり、`node.exe` が残らない (`taskkill /T /F`)。
- [ ] 日本語と空白のパス: `C:\Users\山田 太郎\web-training\課題 1\` のような場所に見本を置いて全部通る。結果のファイル名が相対パスで出て、ユーザー名を含む絶対パスが出ない。
- [ ] 長いパス: 課題フォルダーまで 200 文字を超える深さに `storybook`・`next-app` を置いて通る (`LongPathsEnabled` は既定のまま)。
- [ ] 改行: 提出ファイルを CRLF で保存しても、整形と配布ファイルの照合で要修正にならない。
- [ ] ファイアウォール: `api-test` の `npm start`、`e2e`・`next-app` の確認で、Windows Defender ファイアウォールの許可の確認が出ない。
- [ ] `ci-deploy`: Git for Windows の `git.exe` が PATH から見つかる。コミット前は「コミットしていないファイル」、コミット後は通る。`core.autocrlf=true` (Git for Windows の既定) でも、コミット済みのファイルが「変更あり」にならない。Git の無い環境では「Git が見つかりません」になる。

**macOS**

- [ ] npm の解決: Homebrew (`/opt/homebrew/bin/node`)・nvm・公式 pkg で「開発環境を診断する」が npm の版を出す。Dock から起動した VS Code でも Node.js が見つかる。
- [ ] Apple Silicon (あれば Intel も) で `npm ci` が通る (ネイティブ部品 `@rolldown/binding-darwin-*`・`@next/swc-darwin-*`)。
- [ ] 中断・時間切れのあと、アクティビティモニタに `node`・`chrome-headless-shell` が残らない。
- [ ] ダウンロードした Chromium が Gatekeeper に止められずに起動する。
- [ ] `ci-deploy`: Xcode Command Line Tools の `/usr/bin/git` と Homebrew の git のどちらでも、コミット前は「コミットしていないファイル」、コミット後は通る。Dock から起動した VS Code でも Git が見つかる。
