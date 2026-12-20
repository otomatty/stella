# SQL実践 04 件数、金額、割合を検算する

注文数と購入者数の違いから始めます。件数、合計、割合を計算し、対象が0件でも説明できる集計を作ります。　[前のステージ](../sql-lists/CURRICULUM.md)を終えてから進みます。

## 到達目標

何を1件と数えるかを決め、顧客別の金額や割合を求めて元の一覧と照合できる。

## 図で確かめること

同じ人に印を付け、注文の件数と、買った人の人数を別々に数えます。別の注文が同じ金額だったときも、1件ずつ追いましょう。

[注文の全件数](modules/u01-count/tasks/count/statements/q02.md)　／　[注文数と購入者数を比べる](modules/u02-people/tasks/people/statements/q04.md)。VS Codeの課題パネルとWebの問題文では、図を拡大できます。「手がかり」の復習問題で前の操作を試し、確認A・Bでは図を見ずに別の依頼を解きます。

## 単元と実技

各単元の知識問題は5問です。実技では表と列を読み取り、例で予想してから実行し、修正や条件の変更を試します。末尾の確認A・Bは解き方を指定しません。各問の表は独立しているので、前の答案やデータは必要ありません。

| 単元 | 題 | できるようになること | 実技数 | 確認A | 確認B |
| --- | --- | --- | ---: | --- | --- |
| 1 | [数える対象を決める](modules/u01-count) | 対象に残った行数と入力済みの件数をそれぞれ数えられる | 7 | 採点の進み具合 | 電話相談の完了報告 |
| 2 | [人と取引を区別する](modules/u02-people) | 同じ人の複数取引と同姓同名の別人を区別して人数を求められる | 7 | 受講人数 | ジムの実利用者数 |
| 3 | [金額をまとめる](modules/u03-amounts) | 合計、平均、最小、最大を出し、0件と未入力を区別できる | 7 | 送料を含めて報告 | 設備の試験結果 |
| 4 | [何ごとに集計するかを決める](modules/u04-groups) | 結果の1行が表すものを決め、グループ別の合計と全体を照合できる | 7 | 支店と状態の内訳 | 社食の月末清算 |
| 5 | [集計の前後で絞る](modules/u05-having) | 取引1件への条件と合計への条件を正しい位置に書き分けられる | 6 | 発送が多い地域 | 備品を長く使う部署 |
| 6 | [割合を出す](modules/u06-rates) | 分母と分子を同じ対象から作り、分母が0なら割合を未定にできる | 7 | 受講中の合格率 | 春の回答率 |
| 7 | [月次の数字を報告する](modules/u07-report) | 月次一覧から件数、人数、金額を別々に検算し、条件変更に対応できる | 7 | 合計の条件に変更する | 寄付受付の月報 |

## VS Codeでの確認と提出

1. [初回の手順](../sql-select/modules/u01-first-query/l1-table/steps.md)に沿って準備し、Webの問題で「VS Code で開く」を選びます。
2. 問題の `src/<問題ID>/answer.sql` にSQLを書き、保存して「実行して結果を見る」で確認します。指定された列名と順序、元の表との対応、同じ値の行の数を見比べます。
3. 「確認して提出」で採点に通ったSQLを提出します。目安の時間に制限はありません。すべてのレッスン、知識問題、課題を終えてから次へ進みます。

検索文を1問ずつ実行します。 採点には手元のPostgreSQL（PGlite）を使います。例のほか、値や件数などが異なるデータで同じ依頼を確認します。行の並び順は指定されたときに採点します。

## 解説と知識問題

### 1　数える対象を決める

- [1-1-1 行をまとめて数える](modules/u01-count/l1-count/t1-start/slides.md)　COUNT(*)は条件を満たした行の数を返します。
- [1-1-2 値が入った行だけを数える](modules/u01-count/l1-count/t2-apply/slides.md)　COUNT(列名)は、その列がNULLの行を数えません。
- [知識問題](modules/u01-count/l1-count/knowledge.md)

### 2　人と取引を区別する

- [2-1-1 一覧に戻って人数を予想する](modules/u02-people/l1-people/t1-start/slides.md)　何を一度だけ数えるかに合わせて番号を選びます。
- [2-1-2 同じ番号を一度だけ数える](modules/u02-people/l1-people/t2-apply/slides.md)　COUNT(DISTINCT 列名)で、NULLを除く異なる値の数が分かります。
- [知識問題](modules/u02-people/l1-people/knowledge.md)

### 3　金額をまとめる

- [3-1-1 合計と両端を求める](modules/u03-amounts/l1-amounts/t1-start/slides.md)　SUMは入力された値をすべて足し、MINとMAXは最小値と最大値を返します。
- [3-1-2 平均の分母を確かめる](modules/u03-amounts/l1-amounts/t2-apply/slides.md)　AVGは値が入っている行だけで平均を求めます。
- [3-1-3 対象がない合計を表示する](modules/u03-amounts/l1-amounts/t3-check/slides.md)　足せる値がないときのSUMはNULLです。
- [知識問題](modules/u03-amounts/l1-amounts/knowledge.md)

### 4　何ごとに集計するかを決める

- [4-1-1 同じ値の仲間を集める](modules/u04-groups/l1-groups/t1-start/slides.md)　GROUP BYに指定した値の組ごとに1行の集計結果を作ります。
- [4-1-2 まとめる列を増やす](modules/u04-groups/l1-groups/t2-apply/slides.md)　まとめる単位を細かくすると、同じ部署が複数行に分かれることがあります。
- [知識問題](modules/u04-groups/l1-groups/knowledge.md)

### 5　集計の前後で絞る

- [5-1-1 集計に入れる行を選ぶ](modules/u05-having/l1-having/t1-start/slides.md)　WHEREで対象を選んでからグループを作ります。
- [5-1-2 まとまりごとに合否を決める](modules/u05-having/l1-having/t2-apply/slides.md)　HAVINGは集計したグループを条件で選びます。
- [知識問題](modules/u05-having/l1-having/knowledge.md)

### 6　割合を出す

- [6-1-1 数えたい行だけに印を付ける](modules/u06-rates/l1-rates/t1-start/slides.md)　条件に合うときだけ値を返す式を数えると、全体と一部を同時に集計できます。
- [6-1-2 割れない場合を先に決める](modules/u06-rates/l1-rates/t2-apply/slides.md)　NULLIFで分母の0をNULLにすると、割り算の結果もNULLになります。
- [知識問題](modules/u06-rates/l1-rates/knowledge.md)

### 7　月次の数字を報告する

- [7-1-1 そのまま数えるものを決める](modules/u07-report/l1-report/t1-start/slides.md)　件数は行、人数は人の番号、合計は各行の金額を使って確かめます。
- [7-1-2 期間を変えずに数字を比較する](modules/u07-report/l1-report/t2-apply/slides.md)　一覧と集計が食い違ったら、まず同じ日付列と同じ境界を使ったか確かめます。
- [知識問題](modules/u07-report/l1-report/knowledge.md)

[コース設計](../../../../docs/curriculum/08-sql-course-proposal.md)と[ステージをまたぐ出題例](../../../../docs/curriculum/08-sql-integrated-exercises.md)も参照できます。
