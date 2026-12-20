# SQL実践 06 依頼を読み、既存の集計を直す

増えすぎた売上を調査します。中間結果を確かめ、表を足したときに金額が変わった原因を突き止めます。　[前のステージ](../sql-join/CURRICULUM.md)を終えてから進みます。

## 到達目標

集計の対象と単位を確認し、差が生じた注文を突き止めてSQLを修正できる。

## 図で確かめること

一覧の対象期間を決めてから、同じ注文番号が何回現れるかを確認します。明細を付けた後の行数と、元の注文数を比べましょう。

[注文月で報告する](modules/u01-scope/tasks/scope/statements/q02.md)　／　[繰り返された番号を特定する](modules/u02-trace/tasks/trace/statements/q04.md)。VS Codeの課題パネルとWebの問題文では、図を拡大できます。「手がかり」の復習問題で前の操作を試し、確認A・Bでは図を見ずに別の依頼を解きます。

## 単元と実技

各単元の知識問題は5問です。実技では表と列を読み取り、例で予想してから実行し、修正や条件の変更を試します。末尾の確認A・Bは解き方を指定しません。各問の表は独立しているので、前の答案やデータは必要ありません。

| 単元 | 題 | できるようになること | 実技数 | 確認A | 確認B |
| --- | --- | --- | ---: | --- | --- |
| 1 | [あいまいな依頼を確認する](modules/u01-scope) | 集計の単位、基準日、含める費用、除外条件、渡す列を決めて抽出できる | 7 | 決済が確定した人 | 入金日の請求報告 |
| 2 | [既存のSQLを調べる](modules/u02-trace) | 行の絞り込みと結合を順に確かめ、最初に数が変わった場所を示せる | 7 | 経費が複数ある出張 | 承認履歴が増えた契約 |
| 3 | [別の結果を条件にする](modules/u03-subquery) | 平均との比較、関連記録の有無を使って対象を絞り込める | 7 | 経費がない出張 | 接種の案内を作る |
| 4 | [途中結果を分ける](modules/u04-cte) | 明細を先にまとめ、送料を1回ずつ加えて請求額を出せる | 7 | 出張の精算 | 発送単位の費用 |
| 5 | [二つの一覧を突き合わせる](modules/u05-compare) | 一覧を縦につなぎ、片側の不足と重複回数の差を区別できる | 7 | 予定に対する不足 | 発券し過ぎた人を探す |
| 6 | [売上の差を説明する](modules/u06-difference) | 過大な集計の原因を注文ごとに特定し、件数と金額を別経路で確かめられる | 8 | 顧客別に再確認 | 有効契約の保険料 |

## VS Codeでの確認と提出

1. [初回の手順](../sql-select/modules/u01-first-query/l1-table/steps.md)に沿って準備し、Webの問題で「VS Code で開く」を選びます。
2. 問題の `src/<問題ID>/answer.sql` にSQLを書き、保存して「実行して結果を見る」で確認します。指定された列名と順序、元の表との対応、同じ値の行の数を見比べます。
3. 「確認して提出」で採点に通ったSQLを提出します。目安の時間に制限はありません。すべてのレッスン、知識問題、課題を終えてから次へ進みます。

検索文を1問ずつ実行します。 採点には手元のPostgreSQL（PGlite）を使います。例のほか、値や件数などが異なるデータで同じ依頼を確認します。行の並び順は指定されたときに採点します。

## 解説と知識問題

### 1　あいまいな依頼を確認する

- [1-1-1 先月という言葉をほどく](modules/u01-scope/l1-scope/t1-start/slides.md)　同じ月の依頼でも、申込日と入金日で対応する番号は変わります。
- [1-1-2 金額と渡す相手を決める](modules/u01-scope/l1-scope/t2-apply/slides.md)　だれに何を1行で伝えるかを決めると、必要な列と集計の単位を選べます。
- [知識問題](modules/u01-scope/l1-scope/knowledge.md)

### 2　既存のSQLを調べる

- [2-1-1 集計を外して番号に戻る](modules/u02-trace/l1-trace/t1-start/slides.md)　同じ条件で集計を外し、元の番号と金額を並べると対象を確認できます。
- [2-1-2 一つだけ表を足す](modules/u02-trace/l1-trace/t2-apply/slides.md)　結合を一つ足すたびに、行数と識別番号の種類数を比べます。
- [知識問題](modules/u02-trace/l1-trace/knowledge.md)

### 3　別の結果を条件にする

- [3-1-1 一つの値と比べる](modules/u03-subquery/l1-subquery/t1-start/slides.md)　括弧の中の問い合わせが返す一つの値を、外の行と比べられます。
- [3-1-2 対応する記録の有無を調べる](modules/u03-subquery/l1-subquery/t2-apply/slides.md)　EXISTSは内側に1行でも該当すれば真になり、NOT EXISTSは該当がないときに真になります。
- [知識問題](modules/u03-subquery/l1-subquery/knowledge.md)

### 4　途中結果を分ける

- [4-1-1 途中の表に名前を付ける](modules/u04-cte/l1-cte/t1-start/slides.md)　WITHで途中結果に名前を付けると、後続の問い合わせで表のように読めます。
- [4-1-2 先に同じ単位へそろえる](modules/u04-cte/l1-cte/t2-apply/slides.md)　明細を先に1申請1行にすると、申請ごとの手数料は1回だけ足せます。
- [知識問題](modules/u04-cte/l1-cte/knowledge.md)

### 5　二つの一覧を突き合わせる

- [5-1-1 行を縦につなぐ](modules/u05-compare/l1-compare/t1-start/slides.md)　UNION ALLで同じ意味の列を同じ順に並べると、重なる行も残して二つの結果をつなげられます。
- [5-1-2 片方にしかないものを探す](modules/u05-compare/l1-compare/t2-apply/slides.md)　EXCEPTで左だけにある行を探し、EXCEPT ALLで左に余った回数も調べられます。
- [知識問題](modules/u05-compare/l1-compare/knowledge.md)

### 6　売上の差を説明する

- [6-1-1 差額を番号に戻す](modules/u06-difference/l1-difference/t1-start/slides.md)　どの番号が何回現れ、いくら多く足したかを並べると、報告の差を説明できます。
- [6-1-2 二つの経路で金額を確かめる](modules/u06-difference/l1-difference/t2-apply/slides.md)　注文単位の金額と明細の積み上げを番号ごとに照合してから、合計を比べます。
- [知識問題](modules/u06-difference/l1-difference/knowledge.md)

[コース設計](../../../../docs/curriculum/08-sql-course-proposal.md)と[ステージをまたぐ出題例](../../../../docs/curriculum/08-sql-integrated-exercises.md)も参照できます。
