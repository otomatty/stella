# STELLA（VS Code 拡張）

旧拡張を使っていた方は [クライアント移行ガイド](https://github.com/otomatty/stella/blob/main/docs/stella-client-migration.md) に従い、新 VSIX のインストールと Web からの再接続を行ってください。

拡張 ID: `saedgewell.stella-lms`（publisher `saedgewell`、name `stella-lms`）。パッケージは `apps/vscode`。

学習者のコード演習用。Web LMS はログイン・動画・ドキュメント・クイズ・CMS 用で、演習の編集と採点はこの拡張で行う。

## 学習者の流れ

1. Web にログインする
2. Web のコードレッスン（新形式は課題文レッスン・「単元の課題」、レッスンを終えた星の「課題に取り組む」）で「VS Code で開く」を押す
3. 拡張が入っていなければ、VS Code がディープリンクを受けたときに Marketplace からのインストールを尋ねる（**拡張を Marketplace に公開してから**。下記「Marketplace 公開」）。入れるとそのまま接続 → 課題文の表示まで進む。受講者に VSIX を配らない

**接続先の既定値。** `stella.serverUrl` / `stella.webUrl` は、入れた拡張（`ExtensionMode.Production`）では本番の `https://stella.saedgewell.workers.dev`（Web の Worker が `/api/*` を API へ中継するので API も同じオリジン）、F5 の Extension Development Host とテストでは `http://127.0.0.1:8787` / `http://127.0.0.1:5173`（`src/config.ts` の `setUrlDefaultsForMode`）。ユーザー設定で明示した値はどちらでも優先する。受講者に URL を設定させない。

**学習フォルダーの初回。** Web から課題を開いた初回は尋ねずに `~/web-training` を作って覚え、通知で場所と変え方（`STELLA: 学習フォルダーを選ぶ`）を出す。覚えた場所が消えていたときは、ホームへ黙って分けずに尋ね直す。

Web のボタンは押してから数秒たってもブラウザーから離れなければ（VS Code が無い）、VS Code の入手を案内する（`apps/web/src/lib/vscode-launch.ts`）。

「VS Code で開く」は `POST /api/auth/vscode-link` でワンタイムコードを発行し、`vscode://saedgewell.stella-lms/lesson?stageId=...&lessonId=...&code=...` を開く。拡張はその URI で JWT 交換（未接続時のみ通知）→ レッスン表示までを行うので、接続専用の Web ページは持たない。

未接続・期限切れのまま lesson URI が来た（コードが無い / 使用済み）場合、拡張は `stella.webUrl` のそのレッスンのページ（レッスン不明なら `/stages`）を開いて、同じボタンを押し直してもらう。`STELLA: Web で接続` コマンドも同じ動きをする。

接続後、JWT は VS Code の SecretStorage（キー `stella.accessToken`）に保存される。設定やファイルにトークンを貼らない。

## 詰まったときに講師へ引き継ぐ（Issue #9）

`STELLA: 確認を実行` が未クリアだったとき、演習パネルに **「管理者に引き継ぐ」** が出る。押すと、いま採点したコードと採点失敗サマリ（Lint / AST / 失敗テスト）を `POST /api/submissions` で講師の添削キューに送る。

- 出るのは **採点して未クリアだった直後だけ**。採点が通ったときは「提出」から説明を添えて通常のレビューに送る。
- 手元の採点や引き継ぎだけでは **レッスン完了にはならない**。レビューの合格で完了する。
- 同じ課題で何度押しても、未添削の提出が残っていれば同じ 1 件が上書きされ、`attempt` だけ増える。添削が確定した後に押すと新しい提出になる。
- 添削が確定すると Web に `review_completed` 通知が届き、課題の教材ページにある「提出・レビューを確認する」から結果を読める。

コマンドパレットの `STELLA: 管理者に引き継ぐ` も同じ動きをする（引数なしなら開いている課題）。

## 新形式の課題を受け取る（学習フォルダー、Issue #31）

新形式の課題は、Web の課題文レッスンかステージの「単元の課題」で「VS Code で開く」を押して受け取る。ボタンはワンタイムの接続コードを載せた `vscode://saedgewell.stella-lms/task?taskId=<ステージ>/<単元>/<課題>&code=...` を開くので、未接続でも 1 クリックで接続 → 課題の準備 → 課題文の表示まで進む。

拡張は `GET /api/tasks/bundle` に `extension=<版>` を付ける。API は runner と `problems` から最低版を求め、満たさない拡張には 426 で更新手順を返す。申告のない 0.8.1 以前の拡張も同じ扱いで、最低版の要件がない課題は引き続き開ける。新しい runner や task.json の項目を足すときは、`@stella/shared/tasks/extension-compat` の表にも要件を足す。

- **学習フォルダーは 1 つ。** 初回に「ホームフォルダーに `web-training` を作る」か「既存のフォルダーを選ぶ」かを尋ね、選んだ場所を拡張の globalState に覚える（変えるときは `STELLA: 学習フォルダーを選ぶ`）。ワークスペース設定には置かない — 開いたフォルダーの設定で書き出し先を変えさせないため。ドライブの直下とホームフォルダーそのものは選べない。
- **置き場所は `<学習フォルダー>/<ステージslug>/<単元>/<課題>/`。** 中身は `GET /api/tasks/bundle` が返す README.md・starter の中身（課題フォルダー直下）・`tests/`・`.stella/task.json` と、拡張が書く `.stella/distribution.json`。配布の API は `private/`・ヒント・解答を返さない（解放条件を満たしたものだけを課題パネルで開く。後述）。
- **学習フォルダーをウィンドウの唯一のフォルダーとして開く。** ワークスペースへフォルダーを足すと無題のマルチルートになるため。このウィンドウが学習フォルダーだけを開いていれば、読み込み直さずにそのまま課題文を開く（ホームなどの上位のフォルダー・ステージのフォルダー・学習フォルダーを含むマルチルートでは、学習フォルダーを開き直す）。空のウィンドウではそのまま学習フォルダーを開き、別のフォルダーを開いているときは「このウィンドウで開く / 新しいウィンドウで開く」を尋ねる。
- **フォルダーを開いた先で課題文を開く。** 学習フォルダーを開くと、ウィンドウが読み込み直されるか、学習フォルダーをすでに開いている別のウィンドウへ切り替わる。どちらでも開けるよう、開く課題を拡張の保存領域（globalStorageUri。全ウィンドウで共有）にファイルで控え（10 分で破棄）、学習フォルダーだけを開いたウィンドウが起動したとき（`onStartupFinished`）と前面に来たときに課題文を開く。globalState は別のウィンドウへの反映が非同期なので、この受け渡しには使わない。控えはファイルの付け替え（rename）で 1 つのウィンドウだけが受け取る。
- **課題文の配置は画面の幅に合わせて切り替わる。** 左の列に編集するファイル（`submit.files` に当たり、`protected` ではないファイル。最初の 3 件）を開いてフォーカスを置き、右の列に課題文のパネルを出す。課題文の列が 420px 未満なら、コードと同じグループのタブにまとめる。ステータスバーの「課題文」で前面に出せる。まとめた課題文の幅が 900px 以上になると右の列に戻る。課題を開いてもサイドバーは開かない。パネルの先頭の「進め方」には ① 課題文を読む ② 編集して保存（OS に合わせて `Ctrl+S` / `⌘S`）③ 提出 ④ レビューの進行バーと、前回の確認や課題の状態に応じた「いまやること」を出す。提出後は、AI が確認中、講師の確認待ち、合格、再提出などの状態が出る。レビュー中は「表示を更新する」で状態を確認できる。編集するファイル・課題を確認する・提出する・ヒント・管理者に相談・実行ログはパネルのリンクから操作できる（`src/task-guide.ts`）。README.md はテキストとしては開かない（同じ課題文のタブが並ばないように）。確認の結果とヒントのパネルも、狭いときは同じグループのタブにまとめ、広くて左でファイルを開いていれば右の列（2 列目）に出す（`sideColumn`）。
- **確認中の進み具合。** 通知とステータスバーに「3/4 テスト (Vitest)」のように、いまの手順を表示します。課題文や確認結果のパネルが開いていれば、そこで手順ごとの進み具合と所要時間を確認できます。
- **ステータスバーとエディターの右上。** 課題フォルダーのファイルを開いている間、ステータスバーに「提出する」「課題文」を出し、エディターの右上には確認だけを行う「課題を確認する」も出す（コンテキストキー `stella.inTask`、`src/task-status.ts`）。課題文や結果のパネルに移っても、直前の課題を出したままにする。エディターで課題のファイルを編集中は、`Ctrl+Alt+Enter`（macOS は `⌘⌥Enter`）でも提出に進める（`contributes.keybindings`、条件は `stella.inTask && editorTextFocus && resourceScheme == file && !findWidgetVisible`）。エディターの検索・置換欄を表示している間は、標準の「すべて置換」を優先する。
  課題の状態を押すと実行ログ・前回の確認結果・レビューの結果を開く。問題つきの課題は提出済みの件数を表示する。レビュー待ちと合格の間は「提出する」を隠す。
- **学習ガイドのサイドバー。** STELLA の左側は専用の Webview View。ステージと単元を選び、単元の進み具合・次にやること・番号付きの教材一覧を確認できる。選んだ教材に現在地を表示する。まとめ・スライド・クイズ・動画には「Web で受講」を添え、ブラウザーで開く。新形式の課題と旧形式のコード課題は VS Code で開く。新形式の課題は課題文の既読ではなくレビューの合格で完了に数え、レビュー待ちなら次の教材か Web の確認画面へ案内する。課題を開くと学習ガイドの該当単元を示し、左のファイルと右の課題文を開く。表示素材は `media/learning-sidebar.*`、単元選択と HTML は `src/learning-sidebar.ts`、登録と既存コマンドへの接続は `src/tree.ts`。Webview のメッセージは現在の表示の nonce とカタログの ID で確かめ、任意のコマンド名・URL・教材本文は受け付けない。
- Workspace Trust は学習フォルダーを 1 回信頼すれば、すべての課題に効く。
- 初回の準備先に同じ名前のファイルがある場合は、準備先と衝突したファイルをダイアログと出力パネル「STELLA 課題の準備」に表示します。同じ名前のないメモなどの横には配布できます。同じバージョンを開き直すと、新たに解放された問題のファイルを追加します。
- 教材の更新後は、雛形が同じファイルのコードを残し、未編集の雛形やテスト・課題文を更新します。新しい版で配らなくなった保護対象の設定ファイルなどは片付けます。これらのファイルや編集したテストなどの写しは `.stella/previous/<前の contentHash の先頭 12 文字>/` に残します。編集済みのファイルの雛形も変わった場合は、衝突したファイルを表示し、課題フォルダーを更新せずに止めます。
- 学習フォルダーの中ではリンクをたどらない。途中のフォルダーがリンクやファイルなら書き込まずに止める。学習フォルダー自体はリンクの先でもよい。

### 固定した開始点（01 §4）

前の課題の実装が壊れていて、いまの課題を始められないときは、課題のファイルを開いて `STELLA: 固定した開始点から始める` を実行する。教材に開始点がある課題だけ使える。

- 確認のあと `POST /api/tasks/fixed-start` で受け取り、**隣の `<課題>-fixed-start/` に準備する。** 元の課題フォルダーは変えない。
- 使ったことは LMS（`task_fixed_start_uses`）と `.stella/support.json`（`kind: fixed-start`）に記録され、その課題の提出は「支援付き」になる。手元の記録を消しても、LMS の記録から提出の支援記録に足される。開始点が実装を含む前の課題（教材の `fixedStart.covers`）も、受け取ったあとの提出は LMS の記録から「支援付き」になる（前の課題のフォルダーの `.stella/support.json` には書かない）。罰ではなく記録。
- 配布記録は `{ "taskId", "contentHash", "variant": "fixed-start" }`。テスト・設定（`protected`）は通常の配布と同じなので、提出の照合はそのまま通る。

## 新形式の課題を手元で確かめる（`.stella/task.json`）

新カリキュラム（`docs/curriculum/07-stella-adoption-redesign.md` §5）の課題は、受講者の端末で実行して確かめる。課題フォルダーに `.stella/task.json` があれば、そのフォルダーが課題になる。課題のファイルを開いた状態で次のコマンドを使う。問題つきの課題は、拡張の「提出する」で問題ごとに確認し、通ったらそのまま提出する。

| コマンド | 動き |
|------|------|
| `STELLA: 課題の進め方を見る` | 課題を開いてからレビューの結果を見るまでの 4 段をウォークスルーで読む。課題を開く前にも使える |
| `STELLA: 課題を確認する` | 課題の runner の手順を順に実行し、結果のパネルを開く。結果は `.stella/last-run.json` に残る。エディターの右上・課題文の「進め方」からも実行できる |
| `STELLA: 前回の確認の結果を表示する` | 課題フォルダーに保存した前回の確認の結果をパネルで開く |
| `STELLA: 開発環境を診断する` | Node.js・npm・Git の版を確かめる。課題の `environment` があれば、その要件と照合する |
| `STELLA: 実行ログを表示する` | 道具の出力（出力パネル「STELLA 実行ログ」）を開く |
| `STELLA: ヒント・解答・レビューの結果を表示する` | 課題パネルにヒント・解答例・解説・参照元・レビューの結果を出す（後述）。結果のパネルの「ヒント・解答・レビューの結果」からも開ける。LMS から配布した課題だけ |
| `STELLA: 課題文を表示する` | 課題の `README.md` をパネルで読む。先頭に「進め方」を置く（前述）。OS 別の手順（`:::os`）はタブになり、`process.platform` の OS のタブを開いておく。ステータスバーの「課題文」とエディターの右上のボタンからも開ける。信頼していないフォルダーでも動く |

- **実行するのは固定の手順だけ。** 課題は `runner`（runnerId）、lint・整形の有無（`checks`）、使う道具の組（`toolchain`）を指定する。起動するコマンドと引数は拡張の `src/runner/steps.ts` が決める。課題ファイルや画面の文字列をコマンドとして実行しない。シェルも通さない。
- **信頼したフォルダーでだけ実行する。** Workspace Trust で信頼していないフォルダーでは、プロセスを起動する手順（npm・テスト・診断）を実行しない。HTML の確認（`static-preview`）は拡張の中でファイルを読むだけなので動く。
- **道具は受講者の端末のもの。** Node.js・npm・Git は PATH から探す（拡張自身の実行環境は使わない）。Vitest・Playwright・Next.js や lint・整形・型の確認の道具は、課題フォルダーの `node_modules` に入ったものを使う。JavaScript の実行ファイルは Node.js で、Bun などのネイティブの実行ファイルはそのまま起動する。
- **lint・整形の道具は課題の版で決まる。** `"toolchain": 2` の課題は拡張 0.14.0 以上で oxlint・`bun fmt` を使う。Bun は初回だけ拡張の保存領域に取得して全課題で共用する (実行ファイルは約 110 MB)。`ts-test` は型情報を使う oxlint の規則と TypeScript 7 の `tsc --noEmit` で確認する。oxlint で確認するときは、`eslint-disable`・`oxlint-disable` など、lint の規則を切るコメントが要修正になる。`toolchain` の指定がない課題は ESLint・Prettier を使う。
- **入力中の lint は Oxc 拡張で表示する。** lint を使う `toolchain: 2` の課題を信頼済みのフォルダーで開くと、未導入の場合は Oxc 拡張（`oxc.oxc-vscode`）を案内する。`ts-test` で「設定する」を選ぶと、拡張 0.15.0 以降は同梱のロックファイルを使って tsgolint を各版の初回だけ保存領域に取得する。VS Code のユーザー設定 `oxc.typeAware` と `oxc.path.tsgolint` を設定するため、ほかのフォルダーにも効く。受講者が指定した別のパスは尊重し、STELLA が設定したパスだけ新版へ更新する。
- **依存の準備は課題を開いたときに始める。** LMS から配布した課題を信頼済みのフォルダーで開くと、必要な準備（`npm ci`、Playwright のブラウザー、`dotnet restore --locked-mode`）を裏で始める。準備中に確認や提出を始めると、その完了を待つ。Node.js の課題は lockfile がなければ `npm install` を使い、準備済みで `package.json` と lockfile に変化がなければ再インストールを省く。
- **失敗を 2 種類に分ける。** 受講者のコードや置き場所の問題は「要修正」、Node.js が無い・npm の準備に失敗したなど環境の問題は「環境の問題」にする。環境の問題が出たら、残りの手順は省略する。
- lint・型やコンパイルの指摘・整形が必要な箇所・通らなかったテストは、VS Code の「問題」パネルとエディターの波線にも出る。ファイルを書き換えると、そのファイルの指摘が消える。
- テストの結果は VS Code のテストビューと、テストがある行の左にも出る。通らなかったテストを選ぶと失敗メッセージが読め、期待値と実際の値が分かる場合は差分で見られる。テストビューでテストを 1 件だけ選んで実行しても、その課題の「課題を確認する」の手順が最初から走る。
- **保存していない変更**があれば、保存してから確かめるか尋ねる（確かめるのは保存した内容）。
- **OS 別の手順はタブで出す。** 課題文とヒントのパネルは、`:::os windows` / `:::os macos` のブロックを OS のタブにする。WebView はスクリプトを動かさないので、ラジオボタンと CSS だけで切り替える。既定のタブは `process.platform`（`win32` → Windows、`darwin` → macOS、それ以外は Windows）。
- 提出するファイル（`submit.files`）と配布したファイル（`protected`）の内容ハッシュを結果に添える。ハッシュは BOM を外し、CRLF を LF にそろえてから取る（Windows の改行変換で「改変」と誤判定しないため）。
- **Windows では** npm を `npm.cmd` ではなく `node.exe` で `npm-cli.js` を直接起動する。PATH からは `.exe`・`.com` だけを探す（`.cmd`・`.bat` はシェル無しで起動できない）。時間切れ・中断のときは `%SystemRoot%\System32\taskkill.exe /T /F` で子孫のプロセスごと止める（macOS・Linux はプロセスグループに SIGKILL）。結果に出すパスは、ドライブ文字の大小や日本語のパスの符号化（`file:///C:/Users/%E5%B1%B1…`）の違いがあっても課題フォルダーからの相対パスにする。
- 道具の利用状況の送信（Next.js・Storybook のテレメトリー）は、環境変数で止めて起動する。
- **LMS に送るのは要約だけ（#38）。** 配布した課題（`.stella/distribution.json` がある課題）を確かめるたびに、合格は `POST /api/tasks/local-result`、失敗・環境の問題は `POST /api/tasks/local-runs` に送る。送るのは課題 ID・配布した版の内容ハッシュ・全体の結果・通らなかった手順の種類（`lint`・`test` など）・テストの件数だけで、コード・ファイル名・テスト名・メッセージ・ログ・端末の情報は送らない（`@stella/shared/tasks/local-report`）。管理者は「同じ課題で失敗が続く」ことを知るのに使い、受講者も Web の課題一覧で自分の回数を見られる。中断した実行と、配布記録のない見本は送らない。

| runnerId | 手順 |
|------|------|
| `static-preview` | HTML の確認（Node.js 不要） |
| `env-diagnose` | 開発環境の診断 |
| `node-test` / `dom-test` / `http-mock` / `react-test` / `storybook` / `api-test` / `db` | 依存の準備 → lint・整形（指定時）→ Vitest |
| `ts-test` | 依存の準備 → lint・整形（指定時）→ 型の確認 (tsc) → Vitest |
| `e2e` | 依存の準備 → ブラウザの準備 → lint・整形（指定時）→ Playwright |
| `next-app` | 依存の準備 → ブラウザの準備 → lint・整形（指定時）→ `next build` → Playwright |
| `ci-deploy` | 実行の URL と公開先の URL を尋ねて形を確かめる → Git でコミット済みかを確かめ、手元のコミットを控える（テストは受講者の GitHub Actions が動かす。後述） |

**CI と公開（`ci-deploy`、07 §5.5）。** テストと公開は受講者の GitHub リポジトリの GitHub Actions が行う。受講者は push して Actions の実行が成功したら「提出する」を押し、入力欄に実行の URL（`https://github.com/<owner>/<repo>/actions/runs/<番号>`）と公開先の URL（`https://…`）を入れる。

- 拡張は URL の形だけを確かめる（`@stella/shared/tasks/ci-run`）。実行の URL は https・`github.com`・owner と repo の文字種・`runs/<番号>` の厳密な形だけを受け付け、`?`・`#`・末尾の `/`・ジョブの画面・ポート・`@` は受け付けない。公開先は https の公開のドメインだけ（localhost・IP アドレス・ポート・利用者名は不可）。**拡張は GitHub に通信せず、トークンも扱わない。**
- Git は固定の引数（`rev-parse --show-prefix`・`rev-parse --verify --quiet HEAD`・`-c core.fsmonitor=false status --porcelain=v1 -z --untracked-files=no --ignore-submodules=all`・`ls-files -z`）で、信頼したフォルダーでだけ起動する。入力された URL やファイル名を引数に入れない。課題フォルダーがリポジトリの一番上であること（Actions は一番上の `.github/workflows/` だけを読む）、提出・配布のファイルと課題のワークフロー（`task.json` の `ci.workflow`）がすべてコミット済みで変更が無いことを確かめる。提出するファイルが、CI が実行したコミットの中身と同じであるようにするため。
- Git が無い・リポジトリでない・コミットが無い・コミットしていないファイルがあるときは、パネルで直し方を出す。URL は形が正しければ控える（講師への相談で講師が開ける）。
- 控えた URL と手元のコミット（`git rev-parse HEAD`）は `.stella/last-run.json` の `ci` に残り、提出に入る。次に確認するときは前の URL が入力欄の初期値になる。
- 提出を受けた API が、GitHub の公開 API で実行が成功で終わったこと・同じコミットの実行であること・課題のワークフローの実行であることを確かめる。確かめられない（非公開のリポジトリ・回数制限など）・食い違うときは講師の確認待ちになる。リポジトリは公開にする。

試すときは `apps/vscode/samples/` の見本を開く（`samples/README.md`。Windows・macOS の実機での確認項目もここ）。課題を作るときの runner ごとのテンプレート（`package.json`・lockfile・テストと lint・整形の設定）は `packages/content/templates/runners/`。テンプレートと手順の食い違いは `src/runner/templates.test.ts` が見る。定義の型と検証は `@stella/shared/tasks/*`。提出の手順は後述。AI の一次レビューは #33 で接続する。旧形式の演習（`STELLA: 確認を実行`、QuickJS）も成功後に「提出」し、レビューの合格で修了する。

## 設定

| 設定 | 既定 | 用途 |
|------|------|------|
| `stella.serverUrl` | `http://127.0.0.1:8787` | API オリジン |
| `stella.webUrl` | `http://127.0.0.1:5173` | Web オリジン（未接続時に開き直すレッスンページなど） |

どちらも**ユーザー設定でだけ**変えられる（`scope: application`）。ワークスペース設定（`.vscode/settings.json`）の値は読まない。学習用のプロジェクトを開いただけで API の宛先が変わり、ログインのトークンが別のサーバーへ送られるのを防ぐため。

## 開発（Extension Development Host）

リポジトリルートで API と Web を先に起動する。

```bash
bun run dev:api
bun run dev
```

`apps/vscode` を VS Code で開いて F5 する。コミット済みの `.vscode/launch.json` が `extensionHost` を `--extensionDevelopmentPath` = `apps/vscode` で起動する。モノレポルートを開いている場合、F5 はその設定が無いと Extension Development Host にならない。同じ `extensionHost` 構成を `--extensionDevelopmentPath` が `apps/vscode` を指すようにしてから F5 する。

## ローカル VSIX（開発者の動作確認用）

開発者が手元で入れて確かめるときだけ VSIX を使う。受講者には配らない。

```bash
cd apps/vscode
bun run package
```

`package` は `vsce package --no-dependencies --readme-path MARKETPLACE.md` を回し、`stella-lms-<version>.vsix` を作る。コマンドパレットの **Extensions: Install from VSIX...** で選ぶ。入れた拡張は本番へつなぐので、ローカルの API で確かめるときはユーザー設定で `stella.serverUrl` / `stella.webUrl` を localhost にする。

## Marketplace 公開

受講者への配布は Visual Studio Marketplace に寄せる。VS Code は、入っていない拡張のディープリンク（`vscode://saedgewell.stella-lms/...`）を受けると Marketplace からのインストールを尋ねる — Marketplace に無い拡張では何も起きない。publisher は `saedgewell`、拡張名は `stella-lms`（拡張 ID `saedgewell.stella-lms`、Marketplace の表示名は `STELLA 研修`）。publisher `stella`、拡張名 `stella`、表示名 `STELLA` はいずれも Marketplace で使用中。アクティビティバーのタイトルは `STELLA` のまま。Marketplace の拡張は誰でも入れられる公開物になる（接続できるのは STELLA のアカウントがある人だけ）。VSIX で入れた旧 ID `stella.stella` は別の拡張なので、この版には更新されない。Marketplace から入れ直す。

Marketplace の説明は `MARKETPLACE.md`（受講者向け）。この `README.md` は開発者向けで、`--readme-path` で差し替えるため `.vscodeignore` で外している。

公開は GitHub Actions が行う。`apps/vscode` の変更が main に入ると、`release-vscode.yml` が検証のあと VSIX を GitHub Release に添付し、その版が Marketplace に無ければ `vsce publish --oidc --packagePath` で公開する。認証は OpenID Connect の Trusted Publishing で、PAT はリポジトリに置かない。vsce が使うグローバルな PAT は 2026-12-01 に Azure DevOps から廃止される。同じ版の再 push では Release の VSIX だけを差し替え、本文を保持する。Marketplace に掲載済みなら `--skip-duplicate` で公開を飛ばす。新しい版を出すときは `package.json` の `version` を上げ、同じ PR で `CHANGELOG.md` にその版の節を足す。

**初回だけ:**

1. [Marketplace の管理画面](https://marketplace.visualstudio.com/manage) に、公開に使う Microsoft Entra ID のアカウントでサインインし、publisher ID `saedgewell`、表示名 `STELLA` を作る。ID はあとから変えられない。`package.json` の `publisher` と `@stella/shared/vscode/uris` の `VSCODE_EXT_ID`（`saedgewell.stella-lms`）を合わせる。
2. 公開する人を publisher の **Members** に足す（Contributor 以上）。publisher を作ったアカウントは最初から Owner。人が替わったらここで足し外しする（秘密の受け渡しは要らない）。
3. 同じ管理画面で publisher `saedgewell` の **Trusted Publishing** を1件作る。Repository owner は `otomatty`、Repository は `stella`、Workflow は `release-vscode.yml`、Environment は空にする。ワークフローは GitHub の environment を使わない。

**ワークフローが使えないとき**は、公開する人の端末から出す。vsce は 2.26.1 以降（`bunx @vscode/vsce` は最新を使う）。

```bash
az login                      # publisher のメンバーの Entra ID アカウントで
cd apps/vscode
bunx @vscode/vsce verify-pat saedgewell --azure-credential   # 公開できる権限があるかだけを確かめる
bun run build
bunx @vscode/vsce publish --no-dependencies --readme-path MARKETPLACE.md --azure-credential
```

`--azure-credential` は Azure の既定の資格情報（`az login` のサインインなど）で Marketplace に認証する。`verify-pat` が通らないときは、サインインしたアカウントが publisher の Members にいるか、`az login` が想定のテナントに入っているかを確かめる（`az account show`）。

VSIX は GitHub Releases にも添付する（控え。受講者への配布経路ではない）。

### ヒント・解答例・解説とレビューの結果 (Issue #36)

課題のファイルを開いて `STELLA: ヒント・解答・レビューの結果を表示する` を実行すると、課題パネルが開きます。何を開けるかは LMS（`GET /api/tasks/help`）が課題の種別ごとの表（07 §8。`@stella/shared/tasks/help`）で決め、拡張は同じ表の結果を表示するだけです。

| 種別 | 取り組み中 | 合格後 |
| --- | --- | --- |
| 基礎・接続 | ヒントを 1 段ずつ（方針 → 手がかりのコード → 解答例） | 解答例と解説を自動で開く |
| 自力・修正 | ヒントを 1 段ずつ。解答例は決まった回数の挑戦のあと（既定 5 回。手元の確認の失敗と提出を数える） | 解答例と解説（別解・選び方の理由） |
| 統合 | 案内と参照元だけ | 解答例 |
| 確認A・B | 案内と参照元だけ（ヒントと解答の欄を出さない） | 確認Aだけ解答例 |

- **開くと記録に残る。** パネルのリンクから `POST /api/tasks/help/open` で 1 つずつ開き、LMS が `task_help_opens` に記録してから本文を返す。提出の支援記録には LMS がこの記録を足すので（手元の `.stella/support.json` には書かない）、その後の提出は「支援付き」になる。確認A・Bでは人に回る。罰ではなく記録。合格前の解答例だけ、開く前に確かめる。
- **手元の版の素材だけ。** 配布記録（`.stella/distribution.json`）の `contentHash` を送り、LMS はその版の素材を返す。前の版で作業を続けている受講者には前の版のヒント・解答例・解説を出す。その版の素材が分からないとき（素材の版を記録する前の版など）は何も出さず、「手元の課題が古い版です。最新を受け取り直すと開けます」と出す。
- **解答例は書き出さず、控えもしない。** 解答例は読み取り専用の仮想ドキュメント（`stella-solution:`）で開き、「自分のコードと並べて見る」で差分エディタ（`vscode.diff`）を開く。学習フォルダーには解答例のファイルを作らない。仮想ドキュメントは開くたびに今の接続の受講者で LMS に確かめて読む。接続が変わったら（切断・別の受講者の接続・別のウィンドウでの切り替え）ヘルプのパネルを閉じ、開いている解答例のドキュメントは応答を待たずに案内の文へ差し替えてから読み直す（開いた記録の無い受講者には案内だけになる）。接続の世代はトークンを書き換える前に進み（`auth.ts`）、課題パネルの取得は世代を確かめたトークンでだけ送る（`apiRequest` の `session`）。
- **レビューの結果。** 最新の提出（`GET /api/submissions/:id`）の判定・総評・採用した指摘・AI で確定した所見を出す。人に回した提出の AI の所見は API が返さないので出ない。
- **予備の類題とレビューの観点は出さない。** API がどの条件でも返さない。
- パネルはスクリプトを動かさない。リンクは公開の HTTP(S) と、課題パネルのコマンド（`stella.showTaskHelp`・`stella.openTaskHelpItem`・`stella.compareTaskSolution`）だけで、引数（課題フォルダー・素材の種類・段・解答例のファイル）は受け取るたびに検証する。ファイルを読むだけなので信頼は問わない。

### 新形式の課題を提出する (Issue #32)

`.stella/task.json` の課題は、ファイルを保存して「提出する」を押すと、手元で確認が走ります。保存していない変更がなく、前回の確認が通ったときから提出ファイル・配布したテストや設定・課題の版が変わっていなければ、前回の結果を使います。通らなければ結果のパネルが開き、そこから「管理者に相談」を選べます。「課題を確認する」は確認だけを行います。

問題つきの課題は、通った問題をそのまま提出して次の未提出の問題を開きます。それ以外の課題は振り返りを記入し、「この内容で提出する」を押します。提出するのは `submit.files` に当たるファイルだけです（環境診断 `env-diagnose` は提出ファイルを持ちません）。提出直前にも実行時の内容ハッシュを照合します。確認後に変更した場合は、保存してもう一度「提出する」を押してください。

振り返りや相談は右側の WebView に入力画面を開きます。提出には「取り組んだこと・確認したこと・振り返り」、相談には「困っていること・期待した動きと実際の動き・試したこと」のテンプレートを出します。修正課題では再現・期待と実際・原因・修正・回帰確認も同じ画面で記入します。入力は `.stella/submission-notes.json` へ自動保存し、送信に失敗しても画面に残して再送できます。支援の手入力・選択欄はありません。固定した開始点の配布側が `.stella/support.json` に残した記録と以前の下書きにある支援は自動で添え、ヒント・解答例・解説などは LMS の記録から足します。接続が切り替わるとフォームを閉じ、送信はフォームを開いたときの接続だけで行います。旧形式の演習も同じ振り返り画面を使い、下書きは拡張のワークスペース状態へ保存します。

配布処理 (#31) は `.stella/distribution.json` に `{ "taskId": "<ステージ>/<単元>/<課題>", "contentHash": "<SHA-256>" }` (固定した開始点は `"variant": "fixed-start"` 付き) を保存します。拡張は実行時にもこの版を結果に控えます。教材が更新されても、保存した版の提出とレビューを続けられます。配布記録が無いローカルの見本を現在の教材の版として提出することはできません。

CI と公開 (`ci-deploy`) の課題では、提出に実行の URL・公開先の URL・手元のコミットが入ります。API は提出を受けたときに GitHub の公開 API (`GET /repos/{owner}/{repo}/actions/runs/{id}`。URL は実行の URL から取り出した owner・repo・番号で組み立て直し、公開先には問い合わせない) で実行を 1 回確かめ、結果を提出の機械の照合 (`machine_check.ci`) に残します。照合できない・食い違う提出は講師の確認待ちになり、講師のレビュー画面に実行と公開先へのリンクと照合の理由が出ます。API に任意で `GITHUB_API_TOKEN` (権限なしの fine-grained トークン) を設定すると、未認証の回数制限 (1 時間 60 回) に当たりにくくなります。

API は `/api/submissions` に6点をまとめて受け取り、ファイルを非公開 R2 に保存します。提出ごとに別の ID・試行番号が入り、前の試行は上書きしません。テスト・設定・実行結果との不一致、相談、確認A・Bの支援付きの提出は講師の確認待ちにします。それ以外は `submitted` (画面では「AI が確認中」) として保存し、AI が一次レビューします (#33)。しきい値を満たせば AI で合格、満たさなければ講師の確認待ちになります。講師は提出時の課題文・ファイル・説明・支援と AI の判定の理由をレビュー画面で確認できます。合格すると課題進捗とスキル証拠が更新されます。

API の運用では migration `0045_task_submissions.sql` と seed を適用し、`SUBMISSIONS_BUCKET` に**非公開**の `stella-submissions` バケットを用意してください (初回: `bunx wrangler r2 bucket create stella-submissions`)。公開ドメインや `r2.dev` は有効にせず、提出の所有者または管理者にだけ API がファイルを返します。ローカル Wrangler はバケットを自動で用意します。旧形式の提出 API は引き続き使えますが、コードレッスンの完了・ステージのクリアにはレビューの合格が必要です。

続く `0046_reviewed_code_progress.sql` は、旧仕様で自己申告の完了が残るコードレッスンをレビュー合格に合わせて訂正します。端末の再同期や更新日時には依存せず、閲覧記録・学習ログは残します。修了条件を満たさなくなる自動発行の修了証と受講登録を巻き戻し、監査に記録します。課題が一致する合格、講師発行・失効済みの修了証、課題・レッスンの完了が修了条件になっていないステージ、format 2の課題による修了は維持します。

`0048_ai_first_review.sql` は AI の一次レビューの待ち行列 (`ai_review_jobs`)・結果 (`ai_reviews`)・コーディング規則 (`coding_rules`) の表を足し、導入前に受け付けた未判定の提出を待ち行列に載せます。`ANTHROPIC_API_KEY` が無い環境では AI は判定できず、提出はすべて講師の確認待ちになります。

提出・テナント削除や保存失敗でR2に残ったファイルは、既存の15分間隔のcronが1000件ずつ回収します。アップロードから24時間を超え、D1のファイル索引に参照がないものだけが対象です。走査の続きは非公開バケットの `maintenance/submission-orphans.json` に保存します。判定を訂正したときも受講者に通知し、同じ判定の保存や総評だけの編集では通知を増やしません。
