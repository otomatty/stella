# SQL実践 07 期間と順位を分析する

毎月の動きと商品の順位を調べます。売上が0円の月も含め、最初の月と比較できる月を区別します。　[前のステージ](../sql-audit/CURRICULUM.md)を終えてから進みます。

## 到達目標

取引のない月を補って前月差と累計を求め、同順位の扱いを選べる。

## 図で確かめること

日時を月に分けたら、売上が0円の月も含めて時系列に並べます。前月差を計算する前に、引き算の相手を指でたどりましょう。

[日本のカレンダーで読む](modules/u01-months/tasks/months/statements/q02.md)　／　[修正　前月差の向きを確認する](modules/u04-previous/tasks/previous/statements/q03.md)。VS Codeの課題パネルとWebの問題文では、図を拡大できます。「手がかり」の復習問題で前の操作を試し、確認A・Bでは図を見ずに別の依頼を解きます。

## 単元と実技

各単元の知識問題は5問です。実技では表と列を読み取り、例で予想してから実行し、修正や条件の変更を試します。末尾の確認A・Bは解き方を指定しません。各問の表は独立しているので、前の答案やデータは必要ありません。

| 単元 | 題 | できるようになること | 実技数 | 確認A | 確認B |
| --- | --- | --- | ---: | --- | --- |
| 1 | [月ごとに集計する](modules/u01-months) | 支払時点を日本時間の月にまとめ、年をまたぐ期間も区別できる | 7 | 月ごとの対象売上 | 電子資料の利用人数 |
| 2 | [売上のない月を残す](modules/u02-empty) | 集計に現れない月を月一覧から補い、0件と0円を正しく示せる | 6 | 毎月の来場報告 | 毎月の配達実績 |
| 3 | [順位の意味を決める](modules/u03-rank) | 同点の扱いに合わせ、グループ別に連番、順位、飛ばさない順位を使い分けられる | 8 | 同順位を含めた上位3位 | 同タイムを含む表彰 |
| 4 | [前月と比べる](modules/u04-previous) | 月を補った結果から前月差と期間内の累計を出し、先頭の月を扱える | 7 | 4月からの累計だけを渡す | 部屋別の電力使用量 |
| 5 | [月報を仕上げる](modules/u05-monthly) | 期間、0件、前月差、順位の条件を組み合わせ、月報を検算できる | 7 | 5月開始に変更する | 助成実績を月ごとに比較する |

## VS Codeでの確認と提出

1. [初回の手順](../sql-select/modules/u01-first-query/l1-table/steps.md)に沿って準備し、Webの問題で「VS Code で開く」を選びます。
2. 問題の `src/<問題ID>/answer.sql` にSQLを書き、保存して「実行して結果を見る」で確認します。指定された列名と順序、元の表との対応、同じ値の行の数を見比べます。
3. 「確認して提出」で採点に通ったSQLを提出します。目安の時間に制限はありません。すべてのレッスン、知識問題、課題を終えてから次へ進みます。

検索文を1問ずつ実行します。 採点には手元のPostgreSQL（PGlite）を使います。例のほか、値や件数などが異なるデータで同じ依頼を確認します。行の並び順は指定されたときに採点します。

## 解説と知識問題

### 1　月ごとに集計する

- [1-1-1 その地域の日付を取り出す](modules/u01-months/l1-months/t1-start/slides.md)　時点を表す列を目的の地域の時計に直してから、日付や月を決めます。
- [1-1-2 月初にそろえる](modules/u01-months/l1-months/t2-apply/slides.md)　PostgreSQLのdate_truncで月の初めにそろえると、年月をまとめて扱えます。
- [知識問題](modules/u01-months/l1-months/knowledge.md)

### 2　売上のない月を残す

- [2-1-1 必要な月を先に並べる](modules/u02-empty/l1-empty/t1-start/slides.md)　取引のある月だけを集計しても、取引のない月の行は作られません。
- [2-1-2 該当なしの月を埋める](modules/u02-empty/l1-empty/t2-apply/slides.md)　月一覧の各月に集計を対応させ、相手がない月の金額を0に置き換えます。
- [知識問題](modules/u02-empty/l1-empty/knowledge.md)

### 3　順位の意味を決める

- [3-1-1 一人ずつ番号を振る](modules/u03-rank/l1-rank/t1-start/slides.md)　ウィンドウ関数は行を残したまま、OVERで決めた範囲や順序に沿って計算します。
- [3-1-2 同点を同じ順位にする](modules/u03-rank/l1-rank/t2-apply/slides.md)　同点の後で順位を飛ばすならRANK、飛ばさないならDENSE_RANKを使います。
- [知識問題](modules/u03-rank/l1-rank/knowledge.md)

### 4　前月と比べる

- [4-1-1 一つ前の行を読む](modules/u04-previous/l1-previous/t1-start/slides.md)　LAGは指定した順序で一つ前の行の値を取り出し、前の行がなければ既定でNULLを返します。
- [4-1-2 先頭から足し続ける](modules/u04-previous/l1-previous/t2-apply/slides.md)　ROWSで先頭行から現在行までを計算範囲にすると、行ごとの累計を出せます。
- [知識問題](modules/u04-previous/l1-previous/knowledge.md)

### 5　月報を仕上げる

- [5-1-1 比較に使える月を決める](modules/u05-monthly/l1-monthly/t1-start/slides.md)　期間の先頭を比較なしにするなら、対象月に絞ってから前の行を求めます。
- [5-1-2 月別と全体の金額を合わせる](modules/u05-monthly/l1-monthly/t2-apply/slides.md)　月別の合計をすべて足すと、同じ範囲の取引から直接求めた金額に戻るはずです。
- [知識問題](modules/u05-monthly/l1-monthly/knowledge.md)

[コース設計](../../../../docs/curriculum/08-sql-course-proposal.md)と[ステージをまたぐ出題例](../../../../docs/curriculum/08-sql-integrated-exercises.md)も参照できます。
