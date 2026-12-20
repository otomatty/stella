# SQL実践 05 複数の表を結び、数字を確かめる

注文の顧客名や商品の明細をたどります。注文がない人を一覧に残し、顧客別の件数と金額を前の集計と突き合わせます。　[前のステージ](../sql-aggregate/CURRICULUM.md)を終えてから進みます。

## 到達目標

顧客、注文、明細の関係を読み、対象がない人を残しながら二重計上を防げる。

## 図で確かめること

番号で表をたどり、注文がない人にも顧客番号があることを確かめます。結合の前後で、行が増えたり消えたりする理由を説明しましょう。

[番号をたどる](modules/u01-keys/tasks/keys/statements/q02.md)　／　[初回案内の対象者](modules/u03-left/tasks/left/statements/q03.md)。VS Codeの課題パネルとWebの問題文では、図を拡大できます。「手がかり」の復習問題で前の操作を試し、確認A・Bでは図を見ずに別の依頼を解きます。

## 単元と実技

各単元の知識問題は5問です。実技では表と列を読み取り、例で予想してから実行し、修正や条件の変更を試します。末尾の確認A・Bは解き方を指定しません。各問の表は独立しているので、前の答案やデータは必要ありません。

| 単元 | 題 | できるようになること | 実技数 | 確認A | 確認B |
| --- | --- | --- | ---: | --- | --- |
| 1 | [表の関係を読む](modules/u01-keys) | 1行の意味と番号の役割から、表を結ぶと何行になるか予想できる | 7 | 同じ注文にある商品 | 所属校舎で教室を探す |
| 2 | [一致する行を結ぶ](modules/u02-inner) | 対応する番号を指定し、所属を明示した列だけを返せる | 7 | 事業所名を付ける | 製造元を調べる |
| 3 | [対応がない人も残す](modules/u03-left) | 記録がない人を残し、0件と0円を正しく報告できる | 7 | 事業所をすべて載せる | 著者ごとの刊行実績 |
| 4 | [条件を置く場所を選ぶ](modules/u04-placement) | 顧客を残す条件と対応する注文の条件を分けて一覧を作れる | 7 | 4月出発の件数 | 活動中の部に案内する |
| 5 | [明細をたどる](modules/u05-lines) | 注文と商品の間にある明細から、商品ごとの点数と当時の金額を求められる | 7 | キャンペーンの商品別実績 | 作業用セットの原価 |
| 6 | [二重計上を見つける](modules/u06-double) | 結合前後の行を比べ、注文数、明細行数、点数を分けて検算できる | 8 | 支店ごとの貸出手続きと冊数 | 公演別の購入者と発券 |
| 7 | [顧客別の帳票を作る](modules/u07-customers) | 対象のない顧客も含めた帳票を作り、注文ごとの条件と顧客ごとの条件を切り替えられる | 7 | 合計6,000円以上に変更 | 診療所の月報 |

## VS Codeでの確認と提出

1. [初回の手順](../sql-select/modules/u01-first-query/l1-table/steps.md)に沿って準備し、Webの問題で「VS Code で開く」を選びます。
2. 問題の `src/<問題ID>/answer.sql` にSQLを書き、保存して「実行して結果を見る」で確認します。指定された列名と順序、元の表との対応、同じ値の行の数を見比べます。
3. 「確認して提出」で採点に通ったSQLを提出します。目安の時間に制限はありません。すべてのレッスン、知識問題、課題を終えてから次へ進みます。

検索文を1問ずつ実行します。 採点には手元のPostgreSQL（PGlite）を使います。例のほか、値や件数などが異なるデータで同じ依頼を確認します。行の並び順は指定されたときに採点します。

## 解説と知識問題

### 1　表の関係を読む

- [1-1-1 一つの行を見分ける番号](modules/u01-keys/l1-keys/t1-start/slides.md)　主キーで行を見分け、外部キーで別の表のどの行を指すかを決めます。
- [1-1-2 一人から複数の記録をたどる](modules/u01-keys/l1-keys/t2-apply/slides.md)　1人に複数の記録があると、番号が指す先は同じでも記録は複数行です。
- [知識問題](modules/u01-keys/l1-keys/knowledge.md)

### 2　一致する行を結ぶ

- [2-1-1 条件に合う組を作る](modules/u02-inner/l1-inner/t1-start/slides.md)　INNER JOINはONの条件に合う左右の行を組にして返します。
- [2-1-2 同じ名前の列を使い分ける](modules/u02-inner/l1-inner/t2-apply/slides.md)　同じ列名が複数の表にあるときは、表の別名を付けて指定します。
- [知識問題](modules/u02-inner/l1-inner/knowledge.md)

### 3　対応がない人も残す

- [3-1-1 残したい側を左に置く](modules/u03-left/l1-left/t1-start/slides.md)　LEFT JOINでは右側に相手のいない左の行も残り、右側の列はNULLになります。
- [3-1-2 残った空欄を数えない](modules/u03-left/l1-left/t2-apply/slides.md)　件数には右側で必ず値の入る番号を使い、合計の空欄は必要に応じて0にします。
- [知識問題](modules/u03-left/l1-left/knowledge.md)

### 4　条件を置く場所を選ぶ

- [4-1-1 右に該当する行がなくても残す](modules/u04-placement/l1-placement/t1-start/slides.md)　左の全員を残して対象の記録だけを添えるときは、右側の条件をONに含めます。
- [4-1-2 残す人を決める](modules/u04-placement/l1-placement/t2-apply/slides.md)　結合の後で報告の対象から外す人は、WHEREで絞ります。
- [知識問題](modules/u04-placement/l1-placement/knowledge.md)

### 5　明細をたどる

- [5-1-1 何が何個かを1行にする](modules/u05-lines/l1-lines/t1-start/slides.md)　複数の注文と複数の商品を、注文と商品を指す明細で結びます。
- [5-1-2 そのときの値で積み上げる](modules/u05-lines/l1-lines/t2-apply/slides.md)　購入時の単価と数量を明細ごとに掛け、必要な単位で合計します。
- [知識問題](modules/u05-lines/l1-lines/knowledge.md)

### 6　二重計上を見つける

- [6-1-1 どの番号が増えたかをたどる](modules/u06-double/l1-double/t1-start/slides.md)　結合した直後の番号の組を見ると、どの値が何回現れたかを確認できます。
- [6-1-2 同じ表から三つの数を出す](modules/u06-double/l1-double/t2-apply/slides.md)　注文の番号、明細の行、数量を区別すると、三つの異なる数を報告できます。
- [知識問題](modules/u06-double/l1-double/knowledge.md)

### 7　顧客別の帳票を作る

- [7-1-1 一人ずつ元の注文と照らす](modules/u07-customers/l1-customers/t1-start/slides.md)　顧客番号ごとに件数と合計を出し、全員分を足して元の注文と照らします。
- [7-1-2 条件がかかる単位を読み直す](modules/u07-customers/l1-customers/t2-apply/slides.md)　依頼が変わったら、1回の金額にかかる条件か、一人分の合計にかかる条件かを確かめます。
- [知識問題](modules/u07-customers/l1-customers/knowledge.md)

[コース設計](../../../../docs/curriculum/08-sql-course-proposal.md)と[ステージをまたぐ出題例](../../../../docs/curriculum/08-sql-integrated-exercises.md)も参照できます。
