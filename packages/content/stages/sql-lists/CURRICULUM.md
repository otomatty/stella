# SQL実践 03 業務に渡せる一覧を作る

並べ替えや上位の取り出し、金額計算、日付の範囲を練習します。最後に、支払日を基準にした月次一覧を仕上げます。　[前のステージ](../sql-filter/CURRICULUM.md)を終えてから進みます。

## 到達目標

対象期間と同額時の順序を決め、必要な計算や表示を加えた一覧を渡せる。

## 図で確かめること

同額の2件を見つけ、どちらを先にするかを決めます。行を移した後も注文番号と顧客番号の組が変わっていないか確かめましょう。

[小さな番号から読む](modules/u01-sort/tasks/sort/statements/q02.md)　／　[金額と番号を別の向きにする](modules/u01-sort/tasks/sort/statements/q04.md)。VS Codeの課題パネルとWebの問題文では、図を拡大できます。「手がかり」の復習問題で前の操作を試し、確認A・Bでは図を見ずに別の依頼を解きます。

## 単元と実技

各単元の知識問題は5問です。実技では表と列を読み取り、例で予想してから実行し、修正や条件の変更を試します。末尾の確認A・Bは解き方を指定しません。各問の表は独立しているので、前の答案やデータは必要ありません。

| 単元 | 題 | できるようになること | 実技数 | 確認A | 確認B |
| --- | --- | --- | ---: | --- | --- |
| 1 | [順番を指定する](modules/u01-sort) | 同じ金額が並んでも順序を決め、必要な列だけを返せる | 7 | 安い商品から棚に並べる | 修理待ちの受付順 |
| 2 | [件数を限定する](modules/u02-limit) | 同順位が境目にあっても指定件数だけを安定して取り出せる | 6 | 少ない在庫から3品 | 北の観測記録 |
| 3 | [重複の意味を考える](modules/u03-distinct) | 注文と注文者を区別し、出力する列の組で重複を判定できる | 7 | 会員と分野の対応 | 乗り場の案内 |
| 4 | [計算結果を添える](modules/u04-calculate) | 元の金額を保ちながら請求額を追加し、割り算の型と丸めを指定できる | 8 | 支払いを3人で分ける | 単価を提示する |
| 5 | [表示条件を決める](modules/u05-display) | 未確認、0件、在庫ありを判別し、依頼ごとの表示に変えられる | 7 | 割引の利用を表示する | 検針報告 |
| 6 | [期間を決める](modules/u06-period) | 日本時間で日付の境界を決め、支払日時で月内の全件を抽出できる | 7 | 4月中に確定した入金 | 返品の受付日を使う |
| 7 | [月次一覧を納品する](modules/u07-delivery) | 対象期間と金額条件を保ち、同額時の順序を決めて全件を渡せる | 7 | 請求額を追加する | 修理代の月間明細 |

## VS Codeでの確認と提出

1. [初回の手順](../sql-select/modules/u01-first-query/l1-table/steps.md)に沿って準備し、Webの問題で「VS Code で開く」を選びます。
2. 問題の `src/<問題ID>/answer.sql` にSQLを書き、保存して「実行して結果を見る」で確認します。指定された列名と順序、元の表との対応、同じ値の行の数を見比べます。
3. 「確認して提出」で採点に通ったSQLを提出します。目安の時間に制限はありません。すべてのレッスン、知識問題、課題を終えてから次へ進みます。

検索文を1問ずつ実行します。 採点には手元のPostgreSQL（PGlite）を使います。例のほか、値や件数などが異なるデータで同じ依頼を確認します。行の並び順は指定されたときに採点します。

## 解説と知識問題

### 1　順番を指定する

- [1-1-1 行を並べる](modules/u01-sort/l1-sort/t1-start/slides.md)　ORDER BYで行の順序を指定し、小さい順はASC、大きい順はDESCで表します。
- [1-1-2 同じ値の順を決める](modules/u01-sort/l1-sort/t2-apply/slides.md)　最初の値が同じ行には、次に比べる列をカンマで追加します。
- [知識問題](modules/u01-sort/l1-sort/knowledge.md)

### 2　件数を限定する

- [2-1-1 先頭から取り出す](modules/u02-limit/l1-limit/t1-start/slides.md)　並べた結果の先頭から、LIMITで指定した件数までを取り出せます。
- [2-1-2 境目の同額を扱う](modules/u02-limit/l1-limit/t2-apply/slides.md)　上位の件数が固定なら、最後の1件まで一意に決まる順序を指定します。
- [知識問題](modules/u02-limit/l1-limit/knowledge.md)

### 3　重複の意味を考える

- [3-1-1 同じ値を一度にまとめる](modules/u03-distinct/l1-distinct/t1-start/slides.md)　DISTINCTは選んだ列の値がすべて同じ行を一つにまとめます。
- [3-1-2 同じ名前でも別の人を残す](modules/u03-distinct/l1-distinct/t2-apply/slides.md)　人を一度ずつ返すときは、その人を区別できる番号を基準にします。
- [知識問題](modules/u03-distinct/l1-distinct/knowledge.md)

### 4　計算結果を添える

- [4-1-1 計算した列に名前を付ける](modules/u04-calculate/l1-calculate/t1-start/slides.md)　列どうしを計算し、ASで結果に業務に合う見出しを付けられます。
- [4-1-2 整数の割り算を確かめる](modules/u04-calculate/l1-calculate/t2-apply/slides.md)　割る前に一方をnumericに変えると、整数同士の割り算で小数部分が失われるのを防げます。
- [4-1-3 必要な桁に丸める](modules/u04-calculate/l1-calculate/t3-check/slides.md)　ROUNDの二つ目の値で、小数点以下に残す桁数を指定します。
- [知識問題](modules/u04-calculate/l1-calculate/knowledge.md)

### 5　表示条件を決める

- [5-1-1 条件ごとに表示を変える](modules/u05-display/l1-display/t1-start/slides.md)　CASEは上から条件を調べ、最初に合った値を返します。
- [5-1-2 表示だけを補う](modules/u05-display/l1-display/t2-apply/slides.md)　COALESCEは左から見て最初のNULLでない値を返します。
- [知識問題](modules/u05-display/l1-display/knowledge.md)

### 6　期間を決める

- [6-1-1 基準日を選ぶ](modules/u06-period/l1-period/t1-start/slides.md)　月の範囲は月初以上、翌月初未満で表します。
- [6-1-2 日本時間で区切る](modules/u06-period/l1-period/t2-apply/slides.md)　時点を表すtimestamptzを比較するときは、区切りの時刻に日本の時差を明示します。
- [知識問題](modules/u06-period/l1-period/knowledge.md)

### 7　月次一覧を納品する

- [7-1-1 試作の制限を外す](modules/u07-delivery/l1-delivery/t1-start/slides.md)　全件を渡す依頼では、試作時の件数制限が残っていないか確かめます。
- [7-1-2 一覧を読み直す](modules/u07-delivery/l1-delivery/t2-apply/slides.md)　先頭、同額の順序、期間の両端を別々に確認すると、誤りの場所を絞れます。
- [知識問題](modules/u07-delivery/l1-delivery/knowledge.md)

[コース設計](../../../../docs/curriculum/08-sql-course-proposal.md)と[ステージをまたぐ出題例](../../../../docs/curriculum/08-sql-integrated-exercises.md)も参照できます。
