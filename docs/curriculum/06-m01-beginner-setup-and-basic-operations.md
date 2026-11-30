# M01 初心者向けの環境構築とVS Code基本操作

作成日 2026年10月4日\
改訂日 2026年11月9日\
版 2.4\
状態 設計(dev-env-basics の見直しで決定)\
[全体設計へ戻る](00-overall-design.md)

M01は、VS Codeを初めて使う人が、学習用のフォルダーを開き、HTMLを保存・表示・変更し、次の教材を始められる環境を準備する教材である。手順を見ながら導入できたことと、後日も自分で操作できることを別に記録する。

版2.4の注記(2026-11-09): オーナーの決定により、予定35時間を4時間へ縮めた。STELLAの網羅的な説明より、VS Codeで課題を開く・編集する・保存する・表示する・ファイルを作る・名前を変える・確認して提出する主要な操作を優先する。

18教材パックの合計は1,229時間となる。削った内容の配置は2026-11-16のオーナー決定に従う。相対リンクは `html-css-basics` の最初の単元、ターミナル・Node.jsとnpmの準備・環境診断・Gitのローカルの記録・困ったときの報告は `javascript-basics` の冒頭、ローカルサーバーは `http-async-basics` の冒頭で扱う。本書は教材制作とSTELLA実装のための設計である。STELLA拡張はVisual Studio Marketplaceで公開済みであり、受講者へVSIXは配布しない。本文と課題の草稿、12トピックの台本は作成済みで、参照元と本文は講師の承認待ちである。

## 1 M01の到達目標

学習者が、次の行動を資料を参照しながら自分で行えることを目標にする。

| 行動 | 完了の証拠 | 後続の教材で使う場面 |
| --- | --- | --- |
| VS CodeとSTELLAを起動する | 教材を開き、閉じた後も同じ単元へ戻れる | 全教材の学習開始 |
| 作業フォルダーを開く | 開いているフォルダーと、保存先を説明できる | 教材やプロジェクトの切替 |
| ファイルを作成・編集・保存し、名前を変える | index.htmlを保存し、テキストファイルを作成・改名できる | HTML・CSS・JSの実装 |
| ブラウザで表示・更新する | 変更した見出しが表示される | 画面の制作と確認 |

課題を開き、手元で確認して提出し、結果を読むところまでを一周する。

用語は行動の直前か直後に説明する。「フォルダー」は作業場所を開くとき、「拡張機能」はSTELLA拡張を入れるときに扱う。キーボードのショートカットを暗記することは進級条件にしない。

## 2 導入前から教材を読めるようにする

VS Code未導入の学習者は、ブラウザーの `/start` でU00・U01のスライドとまとめを読める。ログイン前の進捗は記録しない。導入中もブラウザーの案内と問い合わせ先を開いておける構成にする。

```text
ブラウザーで開始案内を読む
  → PCとOSを確認する
  → VS Codeを導入する
  → 日本語表示とSTELLA拡張を準備する
  → Webにログインし、U02の「VS Code で開く」を押す
  → 学習フォルダーを選び、課題文のパネルから進める
```

WebのレッスンとVS Codeの課題は同じ課題IDで結ぶ。「VS Code で開く」が発行する接続コードで拡張を接続する。認証情報を設定へ貼り付けさせない。閉じた後はWebのレッスンから開き直す。必要な導入ページは配布・印刷用にも出力する。

ブラウザーだけでは、ローカルのソフトウェアやファイルの状態を十分に確認できない。導入前は学習者の確認と講師の支援を使い、課題を開けたことと手元の確認の結果で導入を確かめる。環境診断はNode.js・Gitを初めて要する後続ステージで行う。

## 3 標準環境と導入の順序

Windowsを主教材の初期案とし、macOSは独立した操作手順で用意する。受講者のOSを確定してから、対象OS・CPU・インストール方法と確認画面を制作する。WindowsとmacOSのコマンドや画面を一つの手順へ混在させない。

| 準備するもの | 導入する時点 | 設計上の扱い |
| --- | --- | --- |
| 既存のブラウザ | 開始前 | Google Chrome と Microsoft Edge (Chromium 131 以降) を案内する |
| VS CodeのStable版 | U01 | 1.96 以降。公式配布元を案内する |
| 日本語表示 | U01 | 公式の表示言語手順に沿い、Language Packを確認する |
| STELLA拡張 | U01 | Visual Studio Marketplaceで公開済み。拡張ID `saedgewell.stella-lms`・発行者 `saedgewell` を指定する |
| Node.jsとnpm | `javascript-basics` の冒頭 | 検証したLTSの具体的な版をコース環境へ登録する。既存の適合版は再インストールしない |
| Git | `javascript-basics` の冒頭 | 採用する版と公式の導入手順を記載する |
| ローカルサーバー用スターター | `http-async-basics` の冒頭 | 研修側が準備し、起動方法と依存関係を固定する |

最初のHTML表示までは、ブラウザとVS Codeで進める。React、Next.js、DB、Docker、WSL、GitHubへの公開は、それを必要とする後続教材で導入する。最初の単元で用途がまだ分からない設定を大量に行わせない。

WindowsのVS Code導入は、通常の個人用環境では公式のUser setupを入口にする。会社が管理する端末では、研修担当者が認められた導入方法を先に確認する。[VS CodeのWindows向け導入資料](https://code.visualstudio.com/docs/setup/windows)はUser setupとSystem setupを区別している。

学習フォルダーは、学習者が書き込める自分のユーザーフォルダーに`web-training`を作る。講師は実際の端末で場所を確認する。教材に出す絶対パスのユーザー名は例であることを明示し、その文字列をそのまま作らせない。

Node.js・npmの対象版と診断の定義は§9.3に従う。導入手順の本文は後続ステージの執筆(#41)で用意する。

## 4 見直しの方針

1. **VS Codeを使った主要な操作を、このステージの中心にする。** 1周目(読む → 問題 → VS Codeで課題 → 確認 → 提出 → 結果 → 星)を、U02までの約2.5時間で自分の手で通す。
2. **機能は、初めて要る場面で教える。** ヒント、講師への相談、今日の復習、類題、確認A・B、島は、最初の動画に詰めない。出てくる単元で短い動画と1行の説明を出す(§8)。
3. **動画は「見てから同じことをする」の前振りにする。** 1本1〜3分・1本1操作。見た直後に同じ操作を課題で行う。動画と同じ手順を、画像付きの本文でもたどれるようにする(§7)。
4. **失敗を一度体験させる。** 最初の課題では、何も直さずに「課題を確認する」を押し、通らない結果を読んでから直す。保存し忘れたときは、拡張の「保存して確認する / 保存せずに確認する」の確認が出る。
5. **後続のステージが前提にすることを、修了の条件と記録に入れる。** 学習フォルダー、保存・表示・再開の経験、評価する5個のスキルIDを、M02以降がそのまま使える形で残す(§9)。

## 5 4時間の単元構成

| 単元 | フォルダー名 | 題 | 時間 | ログイン前に読める |
| --- | --- | --- | ---: | --- |
| U00 | `u00-start` | STELLAで学ぶ流れ | 0.5 | ○ |
| U01 | `u01-vscode-setup` | VS CodeとSTELLA拡張の準備 | 1 | ○ |
| U02 | `u02-first-task` | はじめての課題を出す | 1 | × |
| U03 | `u03-files` | ファイルとフォルダーの操作 | 1 | × |
| U04 | `u04-check-a` | 確認A | 0.5 | × |
| 合計 | | | 4 | |

5単元・12トピック・課題5つで構成する。時間には説明、操作、支援、確認を含む。環境の不具合やインストールの待ち時間を能力の評価へ入れない。確認Bは確認A合格の7日後に出し、4時間には加算せず、次のステージの評価・復習時間へ計上する。

## 6 単元ごとの中身

形式はformat 2。1単元に1レッスンを置き、短い操作ごとにトピックを分ける。OSで違う手順は `:::os` で分ける。

### U00 STELLAで学ぶ流れ(0.5時間・公開)

- **目標:** 読む → VS Codeで課題を開く → 確認 → 提出 → 結果、の流れを知る。
- **内容:** 1トピック。学習の流れを短く案内する。機能の網羅的な説明はしない。
- **課題:** なし。公開の単元には課題を置かない。

### U01 VS CodeとSTELLA拡張の準備(1時間・公開)

- **目標:** VS CodeとSTELLA拡張を入れ、Webから課題を開く準備をする。
- **内容:** 3トピック。「VS Codeを入れる(日本語表示を含む)」「STELLA拡張を入れる」「Webから課題を開く」を扱う。学習フォルダーとWorkspace Trustは操作に必要な範囲で案内する。
- **課題:** なし。接続はU02の最初の課題を開けたことで確かめる。

### U02 はじめての課題を出す(1時間)

- **目標:** HTMLの見出しを編集・保存し、ブラウザーで確かめ、確認して提出し、結果を読む。
- **内容:** 4トピック。編集と保存、ブラウザーでの表示、課題の確認、提出と結果を扱う。
- **課題:** `q01-first-page`。まず変更せず確認して、通らない結果を読み、見出しを変えて保存・確認・提出する。

### U03 ファイルとフォルダーの操作(1時間)

- **目標:** エクスプローラーで新しいファイルを作って保存し、名前を変え、保存先を確かめられる。
- **内容:** 3トピック。「新しいファイルを作る」「ファイルの名前を変える」「保存先を確かめる」を扱う。
- **課題:** `q01-note-file`、`q03-rename`。

### U04 確認A(0.5時間)

- **目標:** 別の題材で編集・保存・ファイル作成・名前の変更・確認と提出を組み合わせる。
- **内容:** 1トピック。確認Aの進め方と確認Bの予告を扱う。
- **課題:** `a01-check-a`、後日の `b01-check-b`。どちらも `static-preview` のファイル操作の課題とし、Gitと相対リンクは含めない。

### 課題IDと操作の対応

| 単元 | 課題フォルダー | 題 | 種別 |
| --- | --- | --- | --- |
| U00・U01 | — | 課題なし | — |
| U02 | `q01-first-page` | 最初のページを作る | `basic` |
| U03 | `q01-note-file` | メモのファイルを作る | `basic` |
| U03 | `q03-rename` | ファイルの名前を変える | `basic` |
| U04 | `a01-check-a` | 確認A: 自己紹介のフォルダーを整える | `assessment-a` |
| U04 | `b01-check-b` | 確認B: 1週間の予定のフォルダーを整える | `assessment-b` |

U02はHTMLの編集・保存・表示と課題の一周、U03はファイルの作成と改名、U04はこれらを別題材で組み合わせて確かめる。

学習の固定IDを保つため、U02のトピックIDは旧見本単元の `0-1-*` のままとする。U00は `00-1-1`、U01は `01-1-*`、U03は `03-1-*`、U04は `04-1-1` とする。

### 削った内容の行き先

相対リンクは `html-css-basics` の最初の単元、ターミナル・Node.jsとnpmの準備・環境診断・Gitのローカルの記録・困ったときの報告は `javascript-basics` の冒頭、ローカルサーバーは `http-async-basics` の冒頭で扱う(2026-11-16、オーナー決定、#219の案A)。相対リンクは見出しと情報構造、リンク・画像・一覧の導入で教え、困ったときの報告は環境診断で詰まった場面で教える。旧構成の自力・統合の課題と復習のレッスンもこのステージには置かない。

## 7 一つの操作を説明する形式

一つのステップは通常5〜10分の小さな操作にする。インストールのダウンロードや待機は別に扱う。クリックごとに大量の試験を置かず、作業フォルダーを開く、保存する、表示する等の意味のある節目で確認する。

| 画面に載せる項目 | 内容 |
| --- | --- |
| 今回すること | 「学習用のフォルダーを開く」等、一つの行動 |
| 始める状態 | どのアプリを開き、どの画面から始めるか |
| 操作 | メニュー名、クリックする場所、入力する文字。最初はメニュー操作を主にする |
| 操作例の画像 | 対象OS・表示言語・確認した版で撮影し、操作箇所を示す |
| こうなれば完了 | 保存先、表示された文字、URL、版等の観察できる結果 |
| よくある違い | 想定と異なる画面と、元の状態へ戻る方法 |
| 小さな練習 | ファイル名や文章を変え、同じ操作を再度行う |
| 参照元 | 公式ページの該当節、確認日、教材独自の判断 |

画像の中だけに操作内容を書かず、本文にもメニュー名と入力内容を記載する。小さい画面では画像を拡大できるようにする。動画を付ける場合も、静止画と短い手順で同じ操作をたどれるようにする。

コードやコマンドにはコピー用のボタンを付ける。コピーする範囲へプロンプト記号や実行結果を混ぜない。実行結果は別の枠へ置き、版やパスが学習者によって違う箇所を説明する。最初は一つのコマンドを実行し、結果を読んでから次へ進む。

### 保存と更新のステップ例

| 項目 | 学習者に見せる内容 |
| --- | --- |
| 今回すること | 見出しの変更を保存し、ブラウザで確かめる |
| 始める状態 | VS Codeでindex.htmlを開き、同じファイルをブラウザでも表示している |
| 操作1 | 見出しの文章を「今日の学習予定」に変更する |
| 操作2 | VS Codeで Ctrl + S（Mac は ⌘ + S）を押して保存する |
| 操作3 | ブラウザへ移り、更新ボタンを押す |
| 完了条件 | ブラウザの見出しが「今日の学習予定」になっている |
| 変わらない場合 | 保存したか、ブラウザのURLが同じファイルかを確認する |
| 次の練習 | 見出しを別の文章へ変更し、同じ操作を行う |

この例は教材独自の操作課題である。保存操作は[VS Code Editor tutorial](https://code.visualstudio.com/docs/editing/getting-started/editor-tutorial)、文書構造はMDN HTMLを参照する。OS・表示言語別の実画面を撮影して操作箇所を追加する。

### 最初のページの例

U02では、次の教材独自のひな形を課題のスターターとして渡す。各タグの詳しい説明はM02で扱い、ここでは保存と表示の操作を練習する。

```html
<!doctype html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
  <title>はじめてのページ</title>
</head>
<body>
  <h1>Web学習を始めました</h1>
  <p>この文章を変更して、保存と表示を確かめます。</p>
</body>
</html>
```

1. Webの「VS Code で開く」から課題を開き、配られたindex.htmlを確かめる。
2. 何も変えずに「課題を確認する」を押し、通らない結果を読む。
3. OSのファイル操作から、保存したindex.htmlをブラウザで開く。
4. 見出しを変更し、保存してからブラウザを更新する。
5. 「課題を確認する」で合格を確かめ、提出して結果を読む。
6. VS Codeを閉じ、Webから同じ課題を開き直す。

ここではHTMLをローカルファイルとして表示する。`http-async-basics` の冒頭でサーバー経由の表示を追加し、ファイルの表示とHTTPでの取得の違いを確認する。ひな形は独自制作、要素と文書構造の参照元は[MDN HTML](https://developer.mozilla.org/en-US/docs/Web/HTML)と[HTML Living Standard](https://html.spec.whatwg.org/multipage/)とする。

環境確認のコマンドとOS別のターミナル操作は、`javascript-basics` の冒頭で扱う。

## 8 Stellaの機能をどこで初めて教えるか

主要な操作はM01で扱い、それ以外の機能は最初に必要になった場面で説明する。動画がある場合はリンクを置く。新しい機能を初めて使うステージは、この表に行を足す。

| 機能 | 初めて出る場所 | 動画 |
| --- | --- | --- |
| スキルツリー、ガイド、学習のペース | U00 (使い方動画 `overview` に任せ、本文では網羅的に説明しない) | Web収録 |
| 拡張、接続、学習フォルダー、課題文のパネル | U01 | VS Code収録 |
| 確認、提出、AIの一次レビュー、ヒント、星の進捗 | U02 | VS Code収録・Web収録 |
| 今日の復習(知識問題) | 初めて復習が出たとき | Web収録 |
| ヒント、講師に相談 | U02 (まとめで案内) | VS Code収録・Web収録 |
| 解答例、類題 | それぞれ初めて必要になった場面 | VS Code収録・Web収録 |
| 環境診断 | `javascript-basics` の冒頭 | VS Code収録 |
| 説明を添えた提出 | U04の確認A | VS Code収録 |
| 確認A、確認B、修了、島 | U04(修了時に必要な案内) | Web収録 |
| 固定した開始点 | M02以降の、前の成果物を使う最初の課題 | VS Code収録 |
| CIの照合 | `deploy-ops-basics` | (そのステージで作る) |

## 9 後続のステージへの引き継ぎ

### 9.1 修了したときに受講者の手元にあるもの

| もの | 状態 | 使うステージ |
| --- | --- | --- |
| VS Code(日本語表示)とSTELLA拡張 | 接続済みで、Webから課題を開ける | 全ステージ |
| 学習フォルダー `web-training` | `<ステージ>/<単元>/<課題>/` に編集・保存したファイルがある | 後続ステージの準備・提出 |
| 編集・保存・表示・再開の経験 | ファイルの作成と名前の変更、課題の確認・提出まで行える | 全ステージ |

Node.js・npm・Gitとローカルサーバーの経験は前提にしない。

### 9.2 スキルID

このステージで評価するスキルは次の5個とする。後続の課題は習得済みのスキルを `skills.uses` から参照する。

| スキルID | 題 |
| --- | --- |
| `stella-task-loop` | 課題を開き、確認して提出し、結果を読む |
| `open-learning-folder` | 作業フォルダーを開き、保存先を説明する |
| `file-save-reopen` | ファイルを作成・編集・保存し、閉じて開き直す |
| `html-document` | HTMLの文書を作る |
| `preview-changes` | 変更をブラウザーで確認する |

`relative-link`・`terminal-location`・`node-npm-ready`・`git-local-commit`・`local-server-run`・`report-problem` は台帳 `packages/content/skills.json` に残すが、このステージでは評価しない。次のステージで新しく教え、評価する。

| スキルID | 教えて評価する場所 |
| --- | --- |
| `relative-link` | `html-css-basics` の最初の単元 |
| `terminal-location` | `javascript-basics` の冒頭 |
| `node-npm-ready` | `javascript-basics` の冒頭 |
| `git-local-commit` | `javascript-basics` の冒頭 |
| `report-problem` | `javascript-basics` の冒頭(環境診断で詰まったときの報告) |
| `local-server-run` | `http-async-basics` の冒頭 |

### 9.3 環境の版

M01は `static-web-02` を使い、Node.js・npm・Gitの導入や診断を求めない。`javascript-basics` の最初の課題の前に環境診断 (`env-diagnose`、`diagnose-node-01`) を1つ置き、Node.js・npmの版は `node-test-01` に合わせる。Gitの診断は `diagnose-git-01` を使う。

### 9.4 学習フォルダーとGit

学習フォルダーと配布先の並びは引き継ぐ。`javascript-basics` の冒頭で、このフォルダーのローカルの `init`・`add`・`commit`・`diff`・`log` を扱う。名前とメールはリポジトリだけに設定する。`git-record` と `diagnose-git-01` で確かめる。`html-css-basics` ではGitを使わず、先に進めた人はそのあいだGitの記録がない。単元ごとにcommitする習慣は `javascript-basics` から始める。

- リポジトリのルートは学習フォルダー。ステージや課題ごとには作らない。
- 管理しないもの: `node_modules/`、`.stella/last-run.json`(手元の確認の結果)、`.stella/dotnet/`(C#のビルド)。
- `ci-deploy` の課題で学習リポジトリをそのまま使うか別に作るかは、そのステージで決める。

### 9.5 確認A・B、修了と島

- 修了の条件: 全レッスンの完了と、全課題(確認Aを含む)の合格(今の修了の判定のまま)。
- 確認Bは確認Aの合格の7日後に出る。M02の最初の単元を進めている時期にガイドへ出るので、`html-css-basics` の最初の単元に「確認Bが出たら先に解く」と1行書く。
- AWS資格・情報処理資格・Anthropic認定資格・Python・Salesforce案件・C# の島は、このステージのクリアで現れる。約4時間のこのステージをクリアしてから現れることを、修了時に必要な範囲で案内する。
- 学習のペースの開始日は、このステージを初めて始めた日(既定のまま)。
- 旧版(課題1問の合格でクリアできた版)でクリアした受講者は、本格運用の前なので、migration `0071_reset_dev_env_basics_clears` でクリア(修了証と完了の登録)を取り消し、新しい教材で学び直してもらう。修了条件の設定(全レッスンの完了・全課題の合格)もこの migration でそろえる。確認Aに合格している受講者は対象外。島と後続のステージは、クリアし直すまで見えなくなる。進捗の記録は消さない。

### 9.6 このステージを通らない人

- **VS Code の準備がまだの人:** 受講登録があり、`dev-env-basics` を始めておらず、VS Code の接続記録がない人には、今日の先頭と案内されたステージの手順のあとに `setup-vscode` を出す。他の手順がなければ案内が先頭になる。「VS Code の準備がまだです」「課題は VS Code で取り組みます。ログイン前にも読める案内で、VS Code と STELLA 拡張を準備してください。」と表示し、「準備の案内を開く」で公開の `/start` (U00・U01) へ案内する。接続済み・最初のステージの受講登録あり・到達リストの取得失敗なら出さない(ロックはしない)。
- **全受講者:** `javascript-basics` の最初の課題の前に、環境診断の課題 (`env-diagnose`、`diagnose-node-01`) を1つ置く。版は `node-test-01` に合わせ、Gitの診断は `diagnose-git-01` を使う。導入と操作も同ステージの冒頭で扱い、全員がここで診断を通る。
- **開発ラボGの応募者:** 最初に「STELLAの使い方」(`dev-env-basics`) を終え、事前課題の00章 (`devlab-ts-ch00`) に進む。00章は初回からステージ一覧に鍵の付いた星として見え、星のカードで前提を確認できる。「STELLAの使い方」をクリアすると「次にやること」に00章の開始が出る(§11.1)。

### 9.7 後続のステージに書くこと

`html-css-basics` と `javascript-basics` の `CURRICULUM.md` に「M01から引き継ぐもの」の節を足し、§9.1〜9.4を参照する。引き継ぐのはVS Code・拡張・学習フォルダーと評価した5スキルであり、削った内容は習得済みとみなさない。相対リンクは `html-css-basics` の最初の単元、ターミナル・Node.jsとnpmの準備・環境診断・Gitのローカルの記録・困ったときの報告は `javascript-basics` の冒頭、ローカルサーバーは `http-async-basics` の冒頭で扱う。`html-css-basics` は `static-preview` だけを使い、Node.js・Gitを要さない。新しいステージを足すときは、`ADDING_STAGE.md` の手順に「§8の表に、初めて使う機能を足す」を加える。

## 10 使い方動画(Sen方式)

### 10.1 3種類の動画

| 種類 | 作り方 | 例 |
| --- | --- | --- |
| A Webの操作 | Senと同じ。本番と同じビルドを、台本(シナリオ)どおりにヘッドレスのChromiumで操作して撮る | Stellaで学ぶ流れ、結果を見る、今日の復習 |
| B VS Codeの操作 | Aと同じ台本の書き方で、VS Code(Electron)をPlaywrightで操作して撮る | 課題を開く、確認と提出 |
| C OSとインストール | 自動では撮れない。手で撮った画面と台本(`narration.json`)から、今の `build-video.ts` で作る | VS Codeを入れる(Windows・macOS)。Node.jsは後続ステージで扱う |

ナレーションは3種類とも同じTTS(Gemini)と声にそろえる。

### 10.2 Webの収録(A)

Senの `tutorials/` から、次をそのまま持ってくる。

- 台本の書き方: 1ファイル1本の `defineScenario`、操作API(`t.caption`・`t.click`・`t.type`・`t.highlight`・`t.expect`・`t.poster` など)
- 画面に重ねる表示: カーソル、クリックの波紋、押したキー、ステップ番号付きの字幕
- 録画: CDPのスクリーンキャスト → ffmpegでH.264
- ナレーション: Gemini TTS、まとめ読み、キャッシュ、記号の読み替え、`say`
- `t.expect` が1つでも外れたら動画を書き出さない(壊れた画面の動画を出さない)
- `manifest.json` に、チャプターの時刻と、収録したときの画面のハッシュ(`sourceHash`)を残す
- `tutorials:check` で、画面か台本が変わったのに撮り直していない動画を一覧にする

Stellaで変えること:

| 項目 | Sen | Stella |
| --- | --- | --- |
| ログイン | 開発用のサインインAPI | 開発用トークン(`AUTH_JWT_SECRET` で作り、`stella_auth_token_v1` に入れる)。`smoke:core` と同じ |
| データ | シナリオごとに `/api/dev/seed-demo` で初期化 | シナリオごとに一時のD1へ migrate・seed し直す。初めての人は `seed-learner2` を使う |
| 要素の指定 | `data-testid` | 今のWebには `data-testid` が1つも無い。台本が触る要素に足す |
| 置き場所 | `public/tutorials/`(Static Assets) | Senと同じ。台本と仕組みは `apps/web/scripts/tutorials/`、動画・サムネイル・字幕・`manifest.json` は `apps/web/public/tutorials/`(Webの Static Assets。CSPの `media-src 'self'` で読める)。1本あたり数MBで、Static Assetsの1ファイルの上限(25MiB)に収める。リポジトリが重くなったら、教材のR2へ移す |

### 10.3 VS Codeの収録(B)

- Playwrightの `_electron` でVS Codeを起動し、`--extensionDevelopmentPath` でSTELLA拡張を読み込む(VS Code自身の自動テストと同じやり方)。Linuxの収録環境ではxvfbで動かす。
- ローカルのAPI(`dev:api`)と開発用トークンで接続し、一時の学習フォルダーを使う。
- ブラウザーの「VS Codeを開きますか」の確認はOSの画面なので撮れない。その場面は静止画と字幕にする。
- 画面はメニュー操作を主にする(§7)。キーボードの表記がOSで違うためでもある。
- 実現できるかは最初に試作で確かめる(§18のフェーズ2)。できない場合は、code-server(ブラウザーで動くVS Code)で撮る案に切り替える。

### 10.4 OSとインストールの動画(C)

- 今の `build-video.ts`(スライドの見た目に読み上げを付ける)を使う。スライドに、各OSで手で撮った画面を載せる。
- 台本は `narration.json` と `NARRATION_GUIDE.md` の決まりで書く。TTSはGeminiに切り替え、A・Bと声をそろえる。
- 対象のOS・表示言語・版を画面ごとに記録し、VS Codeの版を変えたら撮り直す(§14)。

### 10.5 動画を出す場所

- **A・B(アプリの使い方):** 正本はアプリ側に1つだけ置く。このステージのレッスンは動画のIDで参照し、同じ動画を教材に複製しない。画面を変えて撮り直せば、レッスンの動画も新しくなる。あわせて、各画面のヘルプ(「?」)にもその画面の動画を出す。
- **C(教材の動画):** このステージのレッスンの動画として出す。12トピックすべてに `narration.json` を配置済みである。デプロイ (main への push) では作らない。教材動画は、手元で Gemini TTS の回数を確かめて生成し、動画と字幕を確認してから R2 に上げて D1 に登録する。手順は [教材動画の公開](../ci-cd.md#教材動画の公開) を参照する。
- 動画のプレーヤーにチャプター(ステップ)と字幕を足す。今の `VideoViewer` には無い。
- ログイン前に読める単元(U00・U01)の動画は、公開の単元として再生できるようにする。

### 10.6 撮り直し

- `tutorials:check` をCIの `verify` に警告として入れる(落とさない。画面の変更は多いため)。
- 撮り直しは `bun run tutorials` を手元で動かすか、手動のワークフローで行い、動画と `manifest.json` を更新するPRを作る。
- GitHubのSecretsに `GEMINI_API_KEY` が要る。

## 11 ログイン後の画面

### 11.1 初回のガイド(決定)

- 割り当てのないステージの受講がまだ無く、始められるステージがBasicの1つだけのとき、ガイドの「はじめの一歩」に主ボタン「最初のステージを始める」を出す。押すとそのステージを始め、最初のレッスン(U00の「Stellaで学ぶ流れ」)を開く。割り当てられたステージは通常の名指しの判定と「始められるステージ」の一覧から除く。前提の追加前に00章を始めた人や、前提を免除されて00章を始めた人にも、最初のステージの案内は残る。
- 開発ラボGの応募者には、ステージ一覧に00章を鍵の付いた星として出す。星のカードで前提の「STELLAの使い方」を確認できる。クリア後は「次にやること」に00章の開始を出す。01章は00章のクリア後に表示する。
- 同じカードに「Stellaで学ぶ流れ」の動画(2〜3分)の入口を出す。
- ステージ一覧を開いた直後は現在地の星へ寄せる。現在地がなければ入口の星座へ寄せ、「次にやること」が初回の名指しや案内されたステージなら、盤面にあるその星へ一度寄せる。
- 割り当てのないステージの受講がある人、または始められるBasicが複数の人には、通常のガイドで続きのレッスンがないときにステージ一覧から選ぶ案内を出す。通常のガイドはAPIの `unguided_next_stage_ids` / `has_unguided_enrollment` を使い、古い応答では従来の項目に戻す。
- ホームには「あなたの状況」と「次にやること」の2枚のカードを出す。案内されたステージの枠は置かず、案内元・期限・案内文は表示しない。
- **2026-11-19 オーナー決定**。サーバの現在地が null のときは、案内されたステージのうち進行中、次いで始められるものから1件を選ぶ。同じ状態なら期限の近い順、期限なしは最後、同じならAPI順とする。進行中のステージは本人の受講一覧にあればガイドで続きや仕上げを出す。始められるステージは復習のあと、つまずきの見直しの前に置く。開始の手順にはステージ名の見出しと「始める」ボタンを出す。「始める」は受講登録を作り、最初のレッスンを開く。開けるレッスンがなければステージ詳細を開く。
- 初回の案内・ステージ一覧からの選択・VS Codeの準備は従来の条件で案内の手順のあとに残す。案内されたステージをガイドに表示したり、そこから開始・続きから開いたりしても、サーバのフォーカスは変更しない。本人が選んだ現在地がある場合や案内APIが空・未提供の場合は従来のガイドを出す。
- **2026-11-29 オーナー決定**。盤面・カード表示・コースのパネルの「始める」「続きから」は通信を待たずに現在地を切り替える。導出された現在地は、その星の「続きから」を盤面やガイドで押した時点でフォーカスとして保存する。
- 選んでいた現在地をクリアし、同じコース(島なら同じ島、本土は本土全体の「開発スキル」)で線のつながる続きが1つに決まれば、受講済みなら現在地にし、未受講なら `continuation_stage_id` でガイドの先頭に名指しし、盤面もそのステージへ寄せる。続きが2つ以上なら従来どおり一覧から選ぶ。

### 11.2 WebとVS Codeの行き来

- 「VS Code で開く」を押した後のWeb: 「VS Codeで課題を開いています。次はVS Codeの右側の『進め方』を見てください」と、開かないときの対処(拡張を入れる、学習フォルダーを選ぶ、信頼を確かめる)を順に出す。
- 提出した後のVS Code: 結果が届く場所と、「Webに戻る」の導線を出す。

### 11.3 最初のステージの到達リスト

受講者の `dev-env-basics` のステージ詳細の上部に「STELLA の使い方」を出す。`GET /api/onboarding/first-steps` は認証した本人だけの記録を返す。受講者が手で押すのではなく、既存の表から自動で付ける。`stage_id` はステージの ID (未登録なら null)、`stage_started` は本人のそのステージの受講登録の有無、`items` は下の順の `{ key, done, at }`。日時は ISO 形式、未達は null とする。

共通の定数は `@stella/shared/study/first-steps` の `FIRST_STAGE_SLUG` と `FIRST_TASK_ID` (`dev-env-basics/u02-first-task/q01-first-page`)。

| 項目 (key) | 付ける根拠・日時 |
| --- | --- |
| 最初のレッスンを読む (`read-first-lesson`) | `dev-env-basics` のいずれかのレッスンの `lesson_progress.completed`。完了した行の最初の `updated_at` (完了専用の日時列はない) |
| VS Code とつなぐ (`connected-vscode`) | 本人の `auth_vscode_links.used_at` の最初の日時。使用済み・期限切れ行の定期削除はなく、現在はユーザー削除時に削除する |
| 最初の課題を「課題を確認する」で確かめる (`checked-first-task`) | 最初の課題の `task_local_runs` の合格・失敗・エラーの合計回数が1以上。`first_run_at` |
| 最初の課題を提出する (`submitted-first-task`) | 最初の課題の本人の `submissions.task_id`。最初の `submitted_at` |
| 結果を受け取る (`got-result`) | 最初の課題の本人の提出に `verdict` があること (受講者向け提出 API と同じ確定条件。AI・人の合格・再提出・不合格)。最初の `reviewed_at`。判定日時がない旧記録は日時だけ null |

未達の最初の項目に「次はここ」と手順を1文で示す。全て済んだら「STELLA の使い方はひととおり済みました」の1行に畳む。取得に失敗したらカードを隠す。Web は達成を保存せず、API の結果をそのまま表示する。

講師・管理者は既存の「受講者の学習ペース」 (`LearningPaceManager`) で受講者を選ぶと、最初のステージの受講登録がある人だけの5項目を小さく確認できる。`GET /api/onboarding/first-steps/:userId` は `requirePaceLearner` で担当講師か管理者に限定する。つまずきの自動通知への追加は行わない。

### 11.4 初めの間は見せるものを絞る(試行後に判断)

07 §12.1の試行の結果を見てから決める。最初の課題に合格するまで、ホームのレベル・XP・集中・島を隠すか小さくする。

## 12 よくあるつまずきと支援

| 現象 | 最初に確認すること | 教材で示す復帰方法 |
| --- | --- | --- |
| VS Codeの画面が例と違う | OS、表示言語、開いているビュー | メニューから必要なビューを開く。色や位置の違いだけで誤操作としない |
| フォルダーが表示されない | 単独ファイルだけ開いていないか | 指定したフォルダーを開き直す |
| 変更がブラウザに出ない | 保存、更新、開いているファイルの場所 | 保存して更新し、URL・保存先を照合する |
| HTMLが文章として開く | ファイル名、拡張子、ブラウザへの関連付け | 保存した名前を確認し、ブラウザで対象ファイルを開く |
| STELLAが起動しない | 拡張ID・版、有効状態、必要なログイン、Workspace Trust | 該当する確認から一つずつ行い、ブラウザ版で案内を読む |
| npmの準備が失敗する | 作業フォルダー、package.json・lockfile、ネットワーク | 準備先と提供スターターの版を確認する。組織の接続条件は講師へ引き継ぐ |
| 端末の設定変更が必要 | 会社の管理方法、操作権限 | 研修担当者の導入支援へ回し、学習スキルの不合格にしない |

Workspace Trustは、自分で作った練習フォルダーや、出所を確認した研修資料を対象に説明する。すべてのフォルダーを一律に信頼させない。Restricted ModeではSTELLA拡張からプロセスを起動しない。[VS CodeのWorkspace Trust](https://code.visualstudio.com/docs/editing/workspaces/workspace-trust)を参照元にする。

相談欄は「何をしようとしたか」「どこまで成功したか」「実行した操作またはコマンド」「表示されたメッセージ」を記入する形式にする。添付する画面やログの範囲を指定し、不要なユーザー名・認証情報等は含めない。相談の記録は支援に使うが、`report-problem` はこのステージでは評価しない。

## 13 完了条件と進級

環境の準備は、VS Code、STELLA拡張、学習フォルダー、Webから課題を開く操作を確認して完了にする。手元の確認と提出後のレビューは記録上で区別する。

操作の確認Aは、導入済みの環境で、初めて見る短いファイル操作の仕様を渡して行う。メニュー、公式資料、操作早見表の参照は許可する。講師が代わりに操作した場合は、環境を整えたことと学習者の自力確認を区別する。

| 確認項目 | 合格の条件 |
| --- | --- |
| 作業場所 | 配布された課題フォルダーを開いている |
| 作成・保存・表示 | 指定した文章のHTMLを保存し、該当するページをブラウザで表示する |
| 変更 | 一箇所の追加要求を実装し、保存・更新して確認する |
| ファイル操作 | 新しいテキストファイルを作成し、既存ファイルの名前を変えて保存する |
| 確認と提出 | 手元の確認を通して、ファイルの場所などの説明を添えて提出する |
| 保存先の確認 | 作ったファイルの場所を説明できる |

確認Bは、VS Codeを閉じた状態から再開する別題材の短い課題にする。確認Aの手順を記憶しただけでは完了できないように、フォルダー名と変更内容を変える。参照や支援の扱いは[反復演習と評価](03-repeated-practice-and-assessment.md)を引き継ぐ。

環境に問題がある場合は環境支援へ回し、ブラウザで読める導入案内を確認する。自力操作の不足は、その操作を使う短い問題を追加し、別の仕様で再確認する。M02は環境準備と確認Aを満たして開始し、遅延確認Bの結果は後続の自力・統合課題の進行へ反映する。

## 14 参照元と公開前の制作確認

参照先は2026年10月4日に確認した。これは入口の選定であり、採用端末で手順を再現した記録とは分ける。実教材には該当する節・対象版・利用目的を追加し、[情報源と参照元の記載](05-sources-and-attribution.md)の条件で公開する。

| 資料 | 主に使う単元・説明 |
| --- | --- |
| [VS Code Windows setup](https://code.visualstudio.com/docs/setup/windows)、[macOS setup](https://code.visualstudio.com/docs/setup/mac) | U00〜U01。導入方法、対象OS、導入後の確認 |
| [VS Code Editor tutorial](https://code.visualstudio.com/docs/editing/getting-started/editor-tutorial)、[User interface](https://code.visualstudio.com/docs/editing/getting-started/userinterface) | U03。画面の名称、メニュー、ファイルの操作 |
| [VS Code Display Language](https://code.visualstudio.com/docs/configure/locales)、[Extensions](https://code.visualstudio.com/docs/configure/extensions/extensions) | U01。日本語表示、拡張の導入・確認 |
| [VS Code Workspaces](https://code.visualstudio.com/docs/editing/workspaces/workspaces) | U03。ファイルと作業フォルダーの違い |
| [VS Code Workspace Trust](https://code.visualstudio.com/docs/editing/workspaces/workspace-trust) | U01と支援。信頼する対象と拡張の動作 |
| [MDN Installing basic software](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Environment_setup/Installing_software)、[MDN HTML](https://developer.mozilla.org/en-US/docs/Web/HTML) | U02・U04。ツールの役割、ページの表示、文書の構造 |

次の確認を終えてから、この設計を学習者向け教材として公開する。

1. 対象OS・CPU・VS Code・STELLA拡張の版と導入方法を確定する。
2. VS Code未導入の端末から、ブラウザ案内、導入、Webの「VS Code で開く」から課題を開く操作までを通して確認する。
3. 学習者が使う権限・接続条件で手順を再現し、OS別の画像と結果を記録する。
4. STELLAの拡張ID、配布・更新方法、ログイン、再開、診断の範囲を確認する。
5. 配布されたHTMLの編集・保存・ブラウザーでの表示と、ファイル作成・名前の変更を授業環境で確認する。
6. 独自課題、使用した資料、画像の制作・利用条件を登録する。
7. VS Code未経験者に試してもらい、迷った操作、時間、支援、翌日の再現を観察する。

公式資料のURLや転送先は更新される。基本操作の参照先にはEditor tutorialの現行URLを採用し、資料名、該当する節、ページの内容が教材の目的と一致することを公開前に確認する。

## 15 VS Code拡張の選定と段階的な導入

初日の標準構成は日本語表示とSTELLA拡張にする。M02でPrettier、M03でlintの拡張を追加し、通信・テスト等の拡張はその操作を学ぶ単元で導入する。新しい道具を使う課題（`toolchain: 2`）でlintが有効なら、課題を開いたときにSTELLA拡張がoxlint拡張の有無を確かめる。未導入なら案内を出し、受講者が「入れる」を選ぶ。`ts-test`の課題では、Oxc拡張でも入力中に型を使うlintの指摘を表示できる。「設定する」を選ぶと、STELLAがtsgolintを各版の初回だけ取得し、ほかのフォルダーにも効くOxcのユーザー設定を変更する。受講者が別のtsgolintのパスを設定済みの場合は、その設定を使う。旧形式の課題ではESLint拡張を使う。拡張の導入と使い方は、必要となる教材の時間へ含め、M01の4時間にすべてを詰め込まない。

以下は2026年10月4日に公式資料・各拡張の配布元を確認した選定案である。拡張のIDは似た名称の拡張を区別するために記載する。実際の採用版と教材環境との互換性は、研修側の端末で確認してから確定する。

### 標準として採用する候補

| 拡張と参照元 | 拡張ID | 導入時期 | 教材での用途と確認課題 |
| --- | --- | --- | --- |
| [Japanese Language Pack](https://marketplace.visualstudio.com/items?itemName=MS-CEINTL.vscode-language-pack-ja) | MS-CEINTL.vscode-language-pack-ja | M01 U01 | メニューを日本語で表示する。再起動後に教材の画面と照合する |
| [STELLA拡張](https://marketplace.visualstudio.com/items?itemName=saedgewell.stella-lms) | saedgewell.stella-lms | M01 U01 | Visual Studio Marketplaceから入れる。Webの「VS Code で開く」で課題を開き、確認・提出・再開する。発行者はsaedgewellである |
| [Prettier - Code formatter](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode) | esbenp.prettier-vscode | M02 | HTML・CSSの整形から始め、JS・TSへ継続する。手動で整形し、前後の差分と読みやすさを確かめる |
| oxlint | oxc.oxc-vscode | M03（`toolchain: 2`） | 入力中に診断を表示する。STELLA拡張の案内から導入し、メッセージを読んで自分で原因を直す |
| [ESLint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint) | dbaeumer.vscode-eslint | M03（旧形式の課題） | 未使用の変数等、教えた規則に対する診断を表示する。メッセージを読み、自分で原因を直す |

Prettierは記述形式を整える道具、oxlintとESLintは設定した規則でコードを検査する道具として区別する。いずれも、仕様どおりに動くことを保証するテストとは別に扱う。導入するだけで規則や対象コードが整うとは説明しない。

実行用パッケージ・設定・lockfileは、教材のスターターに用意する。VS Code拡張の版と、プロジェクト内の実行用パッケージの版を別々に記録する。ローカルの実行パッケージと設定で、エディタ、STELLAの確認、CIのチェックを対応付ける。Prettierと旧形式の課題のESLintの参照元は[Prettierの導入](https://prettier.io/docs/install)と[ESLintの導入](https://eslint.org/docs/latest/use/getting-started)とする。

最初は手動整形を練習し、保存と整形の役割を確認してから保存時の整形へ進む。lintもメッセージの理由を読むところから始め、自動修正を扱う際は差分を確認する。ESLintを使う旧形式の課題では、Reactのアクセシビリティを学ぶ段階で[eslint-plugin-jsx-a11y](https://github.com/jsx-eslint/eslint-plugin-jsx-a11y)等のプロジェクト側の規則を追加できる。これは追加のVS Code拡張とは区別する。

### 学習段階で追加する候補

| 拡張と参照元 | 拡張ID | 導入時期 | 用途と前提 |
| --- | --- | --- | --- |
| [REST Client](https://marketplace.visualstudio.com/items?itemName=humao.rest-client) | humao.rest-client | M07・M11 | .httpファイルからHTTPリクエストを送り、応答を見る。メソッド、ヘッダー、JSON、状態コードを観察する |
| [Vitest](https://marketplace.visualstudio.com/items?itemName=vitest.explorer) | vitest.explorer | M05の単体テスト導入時 | Testingビューで実行・失敗・デバッグを確認する。先に教材のVitestをコマンドで実行できる状態を準備する |
| [Playwright Test for VSCode](https://marketplace.visualstudio.com/items?itemName=ms-playwright.playwright) | ms-playwright.playwright | M10の画面連携・E2E導入時 | テスト実行と失敗の調査を行う。教材のPlaywright、対象ブラウザ、設定を準備する |
| [Tailwind CSS IntelliSense](https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss) | bradlc.vscode-tailwindcss | Tailwind CSSを採用した教材だけ | クラスの補完等を利用する。Tailwind自体の導入と設定が前提であり、現段階では必修に追加しない |
| [Error Lens](https://marketplace.visualstudio.com/items?itemName=usernamehw.errorlens) | usernamehw.errorlens | M03以降の任意 | 診断をコード付近にも表示する。標準の問題ビューの読み方を先に学び、表示量を調整する |

VitestとPlaywrightは、CLIでの実行とエディタでの操作を同じ設定へ結び付ける。拡張の操作確認は[VitestのIDE連携](https://vitest.dev/guide/ide)と[PlaywrightのVS Codeガイド](https://playwright.dev/docs/getting-started-vscode)を参照する。拡張からの成功はローカル確認の証拠であり、STELLAの正式評価は既存の方針に従う。

REST Clientの教材用リクエストは、提供APIか学習用のローカルAPIへ送る。実サービスの認証情報をサンプルへ書き込まず、教材で用意したデータと確認する操作を使う。HTTPそのものの根拠はM07の標準資料、拡張の使い方の根拠は配布元の資料として分ける。

### 標準機能とプレビューの構成

HTML・CSS・JavaScript・TypeScriptの言語支援、Emmet、Gitの基本操作、JavaScriptのデバッグは、VS Codeの標準機能を学習の入口にする。参照元は[HTML](https://code.visualstudio.com/docs/languages/html)、[CSS](https://code.visualstudio.com/docs/languages/css)、[JavaScript](https://code.visualstudio.com/docs/languages/javascript)、[TypeScript](https://code.visualstudio.com/docs/languages/typescript)、[Source control](https://code.visualstudio.com/docs/sourcecontrol/overview)とする。Node.js、Git、コンパイラ等の実行用ソフトウェアは別途準備する。

プレビューは、M01のローカルファイル表示、後続で初めて扱う提供スターター、後続のVite・Next.js等の開発サーバーをSTELLAの実行定義で案内する。採用したVS Code版に応じて、[標準のIntegrated Browser](https://code.visualstudio.com/docs/debugtest/integrated-browser)でローカルHTMLやサーバーのURLを開く構成も使える。STELLAの課題文を表示するWebViewと、学習者が作ったページのプレビューは、画面上で区別する。

静的ページの簡易サーバーが別途必要なら、[MicrosoftのLive Preview](https://marketplace.visualstudio.com/items?itemName=ms-vscode.live-server)を追加候補として検証する。確認時の掲載内容には開発中・プレリリースの説明があるため、Stable版の研修で使うリリースと挙動を確認してから採用する。通常の教材で使うプレビュー経路は一つに決め、起動・停止・表示URLを統一して説明する。

### 教材の推奨一覧と設定例

教材のスターターには、段階ごとの.vscode/extensions.jsonを同梱する。次はM03で新しい道具を使う課題（`toolchain: 2`）の推薦例である。M02ではoxlint拡張の行を省き、M03の旧形式の課題ではその行を`dbaeumer.vscode-eslint`に替える。

```json
{
  "recommendations": [
    "MS-CEINTL.vscode-language-pack-ja",
    "saedgewell.stella-lms",
    "oxc.oxc-vscode",
    "esbenp.prettier-vscode"
  ]
}
```

このファイルは推薦の一覧であり、拡張の自動インストールや版の固定には使えない。採用版の記録、導入手順、実際に有効かの確認を別に用意する。参照元は[VS CodeのWorkspace recommended extensions](https://code.visualstudio.com/docs/configure/extensions/extension-marketplace#_workspace-recommended-extensions)とする。

M02の.vscode/settings.jsonは次の初期案にする。プロジェクトには.prettierrc.json等のPrettier設定と、実行用の依存関係を用意する。この例は既存の受講者環境へ適用していない。

```json
{
  "files.autoSave": "off",
  "editor.formatOnSave": false,
  "prettier.requireConfig": true,
  "[html]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[css]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  }
}
```

M03ではJavaScript、M07ではTypeScript、M08ではReact用の言語設定を追加する。保存時の整形を有効にする変更も、教材の操作として説明する。既存の利用者設定の上書きを避けるため、必要に応じて講師が[研修用Profile](https://code.visualstudio.com/docs/configure/profiles)を準備し、教材のワークスペース設定と使い分ける。

### STELLAとの連携と導入の確認

各教材の環境定義には、拡張ID、採用版、導入目的、必要となる単元、必須・推奨・任意、依存パッケージ、参照元、確認日を登録する。STELLAは現在の課題で必要なものを示し、拡張の導入、有効状態、設定、操作確認を分けて記録する。任意拡張がないことを進級の不合格にしない。

STELLA拡張から別の拡張を操作する場合は、採用版の公開APIや利用可能なコマンドを確認する。対象が変わる内部コマンドの呼出しを当然の前提にせず、通常のTestingビュー、ターミナル、メニューからの操作も用意する。STELLAの学習画面を外部拡張の表示だけに依存させない。

公開前には、研修の標準Profileで整形・診断・プレビュー・テスト・教材表示が同時に使えることを確認する。拡張本体のIDと対象版、プロジェクト内の実行パッケージ、設定ファイル、CLIの結果を照合する。導入する拡張を追加する際は、各教材の参照元にも配布元と利用した節を登録する。

## 16 この文書で決めたこと

| 項目 | 決めたこと |
| --- | --- |
| 見直す範囲 | ステージ全体(4時間)。後続のステージと食い違わないよう、引き継ぐ情報(§9)も同じ文書に置く |
| 動画 | 台本から作る。Stellaの画面とVS Codeの画面は、Senと同じく実際のアプリを台本どおりに操作して収録する(§10) |
| 初回のガイド | 割り当てのない受講がまだ無い人には、ガイドが最初のステージを名指しし、主ボタンで始められるようにする(§11.1) |
| 公開の単元の本文 | AIが下書きし(`references.json` は `draft`)、講師が参照元と本文を確かめて `approved` にする。承認待ちはマージ・公開を止めず、講師が後から承認する。AIは `approved` を付けない(SOURCE_GUIDE) |
| スキルID | §9.2の5個 |
| VS Code の準備がまだの人 | 受講登録があり、接続記録がなく最初のステージを始めていない人に `/start` を案内する(§9.6) |
| 到達リスト | 作る(§11.3)。見せるものを絞る案(§11.4)は、07 §12.1の試行の結果を見てから決める |
| 設計の置き場所 | `docs/curriculum/06` を版2.4として書き直す |
| 旧版のクリア | 課題1問でクリアした受講者は、本格運用の前にクリア(修了証と完了の登録)を取り消し、新しい教材で学び直す。島と後続はクリアし直すまで見えない。進捗は残す(§9.5) |


## 17 制作の残り

本文・課題と12トピックの台本は草稿を配置済みである。参照元と本文の講師による確認、実機での操作確認、画像と使い方動画の収録、§11の試行を進める。教材動画は [手元の公開手順](../ci-cd.md#教材動画の公開) に従って作る。作る前に TTS の回数を確かめる。環境診断・Gitの記録は `javascript-basics`、ローカルサーバーの教材は `http-async-basics` の冒頭で制作する(#41)。

## 18 進め方

| フェーズ | 内容 |
| --- | --- |
| 0 設計の確定 | 版2.4の4時間・5単元構成と後続への引き継ぎを設計文書に反映する |
| 1 草稿の確認 | U00〜U04の本文・課題・12トピックの台本と参照元を講師が確認する |
| 2 動画と画像 | OS別の実機確認と画像、Web・VS Codeの使い方動画の収録、[手元で教材動画を生成・公開](../ci-cd.md#教材動画の公開) (作る前に TTS の回数を確かめる) |
| 3 試行 | 07 §12.1の試行で、最初の表示までの時間、止まった場所、支援の量、再開を確かめる |
| 4 後続の執筆 | 相対リンクは `html-css-basics` の最初の単元、ターミナル・Node.jsとnpmの準備・環境診断・Gitのローカルの記録・困ったときの報告は `javascript-basics` の冒頭、ローカルサーバーは `http-async-basics` の冒頭で扱う(#41、§9) |

本文と課題は `stella-course` スキルの手順で書き、参照元は05の決まり(`references.json`)で記録する。
