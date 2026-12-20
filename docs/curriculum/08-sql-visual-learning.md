# SQL実践で図を読み、前の問題を解き直す

[コース全体の設計](08-sql-course-proposal.md) ｜ [段階別の出題例](08-sql-integrated-exercises.md) ｜ [検算メモ](08-sql-checksheet.md)

## 最初の2問で体験すること

1. [問1　注文番号を照合する](../../packages/content/stages/sql-select/modules/u01-first-query/tasks/read-table/statements/q01.md)で、受注票のどの列を倉庫に渡すかを決める。最初のSQLを動かすと商品代金が出る。図の列名と結果の見出しを比べ、列を選び直す。表は5行のままになる。
2. [問2　商品代金を確かめる](../../packages/content/stages/sql-select/modules/u01-first-query/tasks/read-table/statements/q02.md)では、同額の2件をたどる。同じ3,000円でも注文は2件ある。金額が何行出るかを予想し、実行して比べる。
3. 「手がかり」の「復習問題」から前の問題を開ける。単元の最後は図を外し、確認Aでは商品台帳、確認Bでは荷物の表を読む。既習の操作を自分で選べるかを確かめる。

![受注票の注文番号1列を選ぶ。行は5件のまま](../../packages/content/stages/sql-select/modules/u01-first-query/tasks/read-table/statements/images/order.png)

## 10ステージのつながり

全63単元に、処理を追うMermaidの図を1点ずつ置いた。各ステージの要所では、スライドと実技で同じ表や図を見比べられる。問題文の図は合計73点で、末尾の確認A・B（126問）には置かない。学習時間は目安にとどめ、復習回数に上限を設けない。

| 段階 | 図でたどる問題 | 別の例から考える問題 | 後の問題でも確かめること |
| --- | --- | --- | --- |
| 01 | [商品代金を確かめる](../../packages/content/stages/sql-select/modules/u01-first-query/tasks/read-table/statements/q02.md) | [注文番号を照合する](../../packages/content/stages/sql-select/modules/u01-first-query/tasks/read-table/statements/q01.md) | 選ぶ列が変わっても元の行数を保つ |
| 02 | [1人の注文を探す](../../packages/content/stages/sql-filter/modules/u01-match/tasks/match/statements/q02.md) | [支払済みの受注票](../../packages/content/stages/sql-filter/modules/u01-match/tasks/match/statements/q04.md) | 探す条件と返す列を区別する |
| 03 | [小さな番号から読む](../../packages/content/stages/sql-lists/modules/u01-sort/tasks/sort/statements/q02.md) | [金額と番号を別の向きにする](../../packages/content/stages/sql-lists/modules/u01-sort/tasks/sort/statements/q04.md) | 同じ値の行を安定した順序で渡す |
| 04 | [注文の全件数](../../packages/content/stages/sql-aggregate/modules/u01-count/tasks/count/statements/q02.md) | [注文数と購入者数を比べる](../../packages/content/stages/sql-aggregate/modules/u02-people/tasks/people/statements/q04.md) | 行数と人数を数え分ける |
| 05 | [番号をたどる](../../packages/content/stages/sql-join/modules/u01-keys/tasks/keys/statements/q02.md) | [初回案内の対象者](../../packages/content/stages/sql-join/modules/u03-left/tasks/left/statements/q03.md) | 対応する記録のない人も残す |
| 06 | [注文月で報告する](../../packages/content/stages/sql-audit/modules/u01-scope/tasks/scope/statements/q02.md) | [繰り返された番号を特定する](../../packages/content/stages/sql-audit/modules/u02-trace/tasks/trace/statements/q04.md) | 集計前に同じ取引が何行あるか検算する |
| 07 | [日本のカレンダーで読む](../../packages/content/stages/sql-analysis/modules/u01-months/tasks/months/statements/q02.md) | [修正　前月差の向きを確認する](../../packages/content/stages/sql-analysis/modules/u04-previous/tasks/previous/statements/q03.md) | 基準時刻と比較する月をそろえる |
| 08 | [状態も照合する](../../packages/content/stages/sql-changes/modules/u01-precheck/tasks/precheck/statements/q02.md) | [試して取り消す](../../packages/content/stages/sql-changes/modules/u02-trial/tasks/trial/statements/q03.md) | 対象を先に絞り、変更前の状態を復元する |
| 09 | [どの人の注文かを示す](../../packages/content/stages/sql-design/modules/u01-model/tasks/model/statements/q02.md) | [修正　注文ごとに番号を振り直す](../../packages/content/stages/sql-design/modules/u02-create/tasks/create/statements/q05.md) | 識別に必要な列の組を決める |
| 10 | [4月に開催する回](../../packages/content/stages/sql-practice/modules/u01-roster/tasks/roster/statements/q02.md) | [残席を受付に渡す](../../packages/content/stages/sql-practice/modules/u02-seats/tasks/seats/statements/q03.md) | 日付・状態・人数の条件を別の仕事で使う |

## 開発ラボの事前課題から取り入れた考え方

- **前の操作を使う問題に戻れる。** 最初の1問を除く449問から、学習順で前にある問題へ562本のリンクを置いた。このうち別の単元に戻れる問題は239問、前のステージまで戻れる問題は118問。後者は前者に含まれる。ステージ02以降の404問には別途、ステージ01の解説への参照もある。参照だけでは提出済みにならない。
- **同じ手順を別の依頼で試す。** 確認A・Bは両方ともその単元で練習した問題を参照する。最初を除く62単元では、少なくとも一方で既習の別の単元の操作も使う。確認問題に前の問題と同じ解答例を置くと、空白やコメントだけを変更しても検査で止まる。
- **書き方の指定は教材の検査と分ける。** 執筆時は解答例をPostgreSQLの構文木にして、復習先と共通する操作や、変更対象の表・列を確認する。例えば集計と並べ替えの両方に `SELECT` があるだけでは、発展問題同士を復習関係と認めない。受講者には、依頼どおりの結果が得られる別解を認める。
- **後の問題で要求を増やす。** ステージ02からは各単元の冒頭に復習、途中に修正問題を置く。各ステージについて、全単元の末尾2問で使う操作の数の合計が、冒頭2問の合計を上回るかを確認する。題名、雛形の問番号、レッスン順、編集先と入力・出力の説明も検査する。
- **受け取ったままの雛形を確かめる。** 開発ラボと同じ空白の検査を使い、SQLの区切りに紛れた全角空白などを行・列付きで指摘する。コメントの日本語、文字列の値、引用符付きの列名に含まれる空白は残す。
- **誤答を実際に落とせるかを試す。** 入力例とは値や件数の違う表、空の表、操作後の状態を使う。表を新設する問題は作成直後の空の状態を調べる。確認A・Bと修正問題には誤答を置く。例だけに合わせたSQLが通る場合は、条件を一つだけ変えたケースを加える。

現行版は実技450問に対して1,556件の検査と217件の誤答を収録する。文字列の先頭と途中（02）、重複件数の差（06）、変更前の状態と複数条件の漏れ（08）、基準日の前日と当日、座席と数量の制約、改定済みの送料（09）、前年の同じ月しか対象候補がない場合（10）も確かめる。構文解析は共通点を見つける手段なので、図と依頼が合っているか、別の業務で使い直せるかは執筆レビューでも確認する。

## 問題文の管理場所

| 教材 | 執筆する場所 | 配布と表示 |
| --- | --- | --- |
| スライド、手順、知識問題 | `slides.md`、`steps.md`、`knowledge.md` | 教材登録時にレッスンと設問にする |
| ファイル単位の問題（開発ラボのTypeScriptなど） | 雛形の冒頭にある「問N」のコメント | 問題パネルが雛形を読み、Web用の問題レッスンにも登録する |
| フォルダー単位、確認だけの問題 | 従来は `task.json` の `problems[].statement` にMarkdown文字列 | 既存のインライン形式も使える |
| SQL実践の全450問 | `tasks/<課題>/statements/<問題ID>.md` を `task.json` の `statementFile` で参照 | 登録時に本文 `statement` と図の位置・説明・SHA-256を表す `figures` に展開する |

Webと拡張の原稿は共通。Webの問題レッスンの本文はD1の `lessons.markdown` に入り、図の情報は課題の定義から渡す。拡張は配布済みの `.stella/task.json` と `problem-media/<SHA-256>.png` を使う。受講者が編集して提出するのは `src/<問題ID>/answer.sql`。設問ごとの図や、検索結果のプレビューは提出しない。`references.json` にある `tasks/<課題>/README.md` は出典登録のためのキーとして残る。

## 図の作り方と配布

[執筆ルール](../../packages/content/STYLE_GUIDE.md#問題文の図とmarkdown)に従い、独立した段落にPNGまたはMermaidを書く。表の関係には `erDiagram`、処理の順序には `flowchart`、抜き出す列や行の比較には色と見出しのあるPNGを使う。図だけに条件を書かない。

執筆用の[書き出し処理](../../packages/content/scripts/render-problem-figures.ts)が、固定した版のMermaidと日本語フォントをChromiumで読み込む。外部通信を止め、[Mermaidの描画API](https://mermaid.js.org/config/usage.html)で作った図をPNGにする。原稿、生成した画像、描画設定の版からファイル名を決める。受講者の端末に作図ツールの追加は不要。

- 拡張は[Webviewのセキュリティ指針](https://code.visualstudio.com/api/extension-guides/webview#security)に沿い、課題内の画像を検証してからPNGのデータとして渡す。外部の画像URLやMermaidのコードをWebviewに流さない。
- Webは認証付きの `GET /api/tasks/problem-figure` で、課題ID・問題ID・画像のハッシュが一致する図だけを受け取る。管理者、受講できる課題の受講者、飛び級テストでその問題を指定された人が対象。教材一覧には画像本体を含めない。
- 両画面で「図を拡大」と「元の大きさに戻す」を使える。取得に失敗しても説明と表を残す。VS Codeでは配布後に問題の図を見るための再接続は不要。復習先を開くときと提出するときは接続する。

## 更新と検証

リポジトリのルートで実行する。Mermaidを書き直した場合は最初に対象ステージの図を作る。未変更の図は再生成しない。出典と単元の版を[台帳の手順](../../packages/content/SOURCE_GUIDE.md#単元の版と内容の指紋)に従って更新する。

```sh
bun run --filter=@stella/content figures:render sql-select
bun run --filter=@stella/content check:sql
bun run content:check
```

`check:sql` は原稿・参照・構文木・テストの構成を調べる。ケース名だけを変えて同じ入力を繰り返していないか、各問題で使う表の組み合わせで比べる。空のデータベースに表を作る問題では、作成後に試すSQLを比べる。`content:check` は全体の検査に加えて、変更した採点処理で解答例と誤答を実行する。図の欠落・破損・古い生成結果・未使用ファイルは、実行のキャッシュに関係なく検出する。

原稿移行では、問題ID・順番・題名・本文を維持した。課題の配布内容のハッシュには図も含める。合格を引き継ぐための問題別の照合では、説明用の図を除き、テストや実行用の画像を含める。未公開の移行前原稿と比べると、414問は同一で、個別テストを直した7問、テスト名を直した8問、共通の入力データを直した3単元の21問は異なる。既存の受講記録を一括で書き換える処理は加えていない。

公開時は図を含む課題に対応した **STELLA拡張0.23.0以上** が必要。旧版の通常配布と配布履歴の取得にはAPIが更新案内（426）を返す。拡張の配布を確認してから受講者にコースを案内する。Web用のスライドの図は既存のR2アップロード、問題の図は課題の配布データで更新する。
