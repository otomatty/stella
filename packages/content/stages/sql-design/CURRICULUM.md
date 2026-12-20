# SQL実践 09 表を設計し、既存のデータを守る

誤った登録を防ぐ仕組みを表に持たせます。今の価格を変えても、注文当時の売上を再現できるようにします。　[前のステージ](../sql-changes/CURRICULUM.md)を終えてから進みます。

## 到達目標

制約のある表、ビュー、索引を作り、過去の明細を失わずに変更できる。

## 図で確かめること

顧客と注文の対応を確認し、どの表のどの列で1件を区別できるか考えます。別の注文で明細番号が同じになってもよい理由を説明しましょう。

[どの人の注文かを示す](modules/u01-model/tasks/model/statements/q02.md)　／　[修正　注文ごとに番号を振り直す](modules/u02-create/tasks/create/statements/q05.md)。VS Codeの課題パネルとWebの問題文では、図を拡大できます。「手がかり」の復習問題で前の操作を試し、確認A・Bでは図を見ずに別の依頼を解きます。

## 単元と実技

各単元の知識問題は5問です。実技では表と列を読み取り、例で予想してから実行し、修正や条件の変更を試します。末尾の確認A・Bは解き方を指定しません。各問の表は独立しているので、前の答案やデータは必要ありません。

| 単元 | 題 | できるようになること | 実技数 | 確認A | 確認B |
| --- | --- | --- | ---: | --- | --- |
| 1 | [関係を図で読む](modules/u01-model) | 業務のまとまりと関係を図で読み、注文ごと、商品ごと、明細ごとに持つ値を選べる | 7 | 契約したときの料金を守る | 機材の貸出記録 |
| 2 | [表と列を作る](modules/u02-create) | 記録する値の意味に応じて型と主キーを選び、列を定義できる | 8 | 利用時点も記録する | レーンの割り当て |
| 3 | [不正な入力を防ぐ](modules/u03-constraints) | 参照、重複、必須、範囲の制約を組み合わせ、正しい登録を妨げず不正な登録を拒める | 7 | 顧客ごとの割り当て | 機材の貸出日数 |
| 4 | [データを保って変える](modules/u04-migration) | 既存行を残して列を追加し、初期値、以後の既定値、失敗時の復旧を確認できる | 7 | 受注経路を追加する | 設置年で点検対象を決める |
| 5 | [利用者に必要な列を渡す](modules/u05-view) | 依頼された列と行に絞ったビューを作り、元の変更が反映されるか確かめられる | 7 | 過去の代金を何度も読む | 配車受付の一覧 |
| 6 | [検索の仕方を読む](modules/u06-index) | 検索条件と並び順に合う索引を作り、実行計画と結果の違いを説明できる | 7 | 商品の履歴を追う | 測定結果をたどる |
| 7 | [過去の売上を守る](modules/u07-history) | 価格改定後も過去の明細と月報を再現し、欠落と重複を検出できる | 7 | 月報への影響を確認する | 配送の料金改定 |

## VS Codeでの確認と提出

1. [初回の手順](../sql-select/modules/u01-first-query/l1-table/steps.md)に沿って準備し、Webの問題で「VS Code で開く」を選びます。
2. 問題の `src/<問題ID>/answer.sql` にSQLを書き、保存して「実行して結果を見る」で確認します。指定された列名と順序、元の表との対応、同じ値の行の数を見比べます。
3. 「確認して提出」で採点に通ったSQLを提出します。目安の時間に制限はありません。すべてのレッスン、知識問題、課題を終えてから次へ進みます。

変更は練習用の表に限ります。対象外の行と、取り消し後の状態も調べます。 採点には手元のPostgreSQL（PGlite）を使います。例のほか、値や件数などが異なるデータで同じ依頼を確認します。行の並び順は指定されたときに採点します。

## 解説と知識問題

### 1　関係を図で読む

- [1-1-1 線の両端から読む](modules/u01-model/l1-model/t1-start/slides.md)　表と表の関係を描くER図では、線の両端から何行と対応するかを読みます。
- [1-1-2 同じ事実を一か所で管理する](modules/u01-model/l1-model/t2-apply/slides.md)　どの番号で値が決まるかを手がかりに表を分け、同じ情報を何か所も直す手間を減らします。
- [知識問題](modules/u01-model/l1-model/knowledge.md)

### 2　表と列を作る

- [2-1-1 値の形を型で決める](modules/u02-create/l1-create/t1-start/slides.md)　CREATE TABLEで表名を付け、列ごとに名前と型を決めます。
- [2-1-2 組で1行を識別する](modules/u02-create/l1-create/t2-apply/slides.md)　PRIMARY KEYに複数の列を指定すると、その組の重複と各列のNULLを防げます。
- [知識問題](modules/u02-create/l1-create/knowledge.md)

### 3　不正な入力を防ぐ

- [3-1-1 参照先と重複を確かめる](modules/u03-constraints/l1-constraints/t1-start/slides.md)　REFERENCESで参照先を決め、UNIQUEで値や組の重複を防げます。
- [3-1-2 範囲と未入力を別に防ぐ](modules/u03-constraints/l1-constraints/t2-apply/slides.md)　CHECKで値の条件を決め、未入力も拒むにはNOT NULLを合わせて指定します。
- [知識問題](modules/u03-constraints/l1-constraints/knowledge.md)

### 4　データを保って変える

- [4-1-1 一律の初期値を付ける](modules/u04-migration/l1-migration/t1-start/slides.md)　既存の表に列を加えるとき、既存行に入る値と次回の登録時の値を決めます。
- [4-1-2 補ってから必須にする](modules/u04-migration/l1-migration/t2-apply/slides.md)　条件ごとに値が違う移行では、列を追加して補い、全件に値があることを確認してから必須にします。
- [知識問題](modules/u04-migration/l1-migration/knowledge.md)

### 5　利用者に必要な列を渡す

- [5-1-1 検索に名前を付ける](modules/u05-view/l1-view/t1-start/slides.md)　ビューは、保存した検索に名前を付けて表のように参照する仕組みです。
- [5-1-2 基の表を変えて読み直す](modules/u05-view/l1-view/t2-apply/slides.md)　通常のビューでは参照した時点の元データに基づいて結果が決まります。
- [知識問題](modules/u05-view/l1-view/knowledge.md)

### 6　検索の仕方を読む

- [6-1-1 よく探す順番を考える](modules/u06-index/l1-index/t1-start/slides.md)　複数列の索引では、どの列から順に探すことが多いかを考えて列を並べます。
- [6-1-2 探し方の予定を読む](modules/u06-index/l1-index/t2-apply/slides.md)　EXPLAINはデータベースが選んだ処理の計画を示します。
- [知識問題](modules/u06-index/l1-index/knowledge.md)

### 7　過去の売上を守る

- [7-1-1 どの時点の単価かを決める](modules/u07-history/l1-history/t1-start/slides.md)　過去の金額は取引時に記録した単価と数量から再現します。
- [7-1-2 変更前後の差を読み直す](modules/u07-history/l1-history/t2-apply/slides.md)　行の番号と当時の値を照合し、重複を防ぐ条件も新しい表に残します。
- [知識問題](modules/u07-history/l1-history/knowledge.md)

[コース設計](../../../../docs/curriculum/08-sql-course-proposal.md)と[ステージをまたぐ出題例](../../../../docs/curriculum/08-sql-integrated-exercises.md)も参照できます。
