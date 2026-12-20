# SQL実践 02 条件に合う行を選ぶ

5件の受注票に条件を足し、対象となる注文を選びます。3,000円ちょうどや未入力をどう扱うか、手で予想してから実行します。　[前のステージ](../sql-select/CURRICULUM.md)を終えてから進みます。

## 到達目標

金額や状態の条件を組み合わせ、境界の値や未入力を含む注文から、必要な行と列だけを選べる。

## 図で確かめること

条件に使う列と、依頼先に渡す列をそれぞれ指で追います。支払済みの行だけに印を付けてから、必要な列を読みましょう。

[1人の注文を探す](modules/u01-match/tasks/match/statements/q02.md)　／　[支払済みの受注票](modules/u01-match/tasks/match/statements/q04.md)。VS Codeの課題パネルとWebの問題文では、図を拡大できます。「手がかり」の復習問題で前の操作を試し、確認A・Bでは図を見ずに別の依頼を解きます。

## 単元と実技

各単元の知識問題は5問です。実技では表と列を読み取り、例で予想してから実行し、修正や条件の変更を試します。末尾の確認A・Bは解き方を指定しません。各問の表は独立しているので、前の答案やデータは必要ありません。

| 単元 | 題 | できるようになること | 実技数 | 確認A | 確認B |
| --- | --- | --- | ---: | --- | --- |
| 1 | [値が一致する行を選ぶ](modules/u01-match) | 注文ごとの状態を読み、条件に使った列を相手に渡す列から外せる | 7 | キャンセル以外を調べる | 完了した手続き |
| 2 | [境界を決める](modules/u02-boundary) | 以上・以下と、境界を含まない比較を使い分けられる | 7 | 送料を調べる | 電池を交換する |
| 3 | [条件を重ねる](modules/u03-range) | 上下限と状態のすべてを満たす記録に絞れる | 7 | 中型の速達便 | 施設の利用案内 |
| 4 | [どちらかを満たす行を選ぶ](modules/u04-choices) | 候補をまとめて共通条件を適用し、除外の範囲も説明できる | 7 | 東西以外の荷物 | 貸せる自転車 |
| 5 | [候補や文字で探す](modules/u05-patterns) | 候補の一覧と名前の一部分を使って行を選べる | 7 | 図書館の特集 | 倉庫の棚卸し |
| 6 | [未登録を区別する](modules/u06-nulls) | 未確認の値、0、空文字を区別して抽出できる | 7 | 連絡できる受講者 | 点検済みで異常なし |
| 7 | [対象の注文を選ぶ](modules/u07-target) | 依頼から出力列と対象条件を分け、同額注文を落とさず一覧を渡せる | 7 | 案内対象を変える | 経理の申請票 |

## VS Codeでの確認と提出

1. [初回の手順](../sql-select/modules/u01-first-query/l1-table/steps.md)に沿って準備し、Webの問題で「VS Code で開く」を選びます。
2. 問題の `src/<問題ID>/answer.sql` にSQLを書き、保存して「実行して結果を見る」で確認します。指定された列名と順序、元の表との対応、同じ値の行の数を見比べます。
3. 「確認して提出」で採点に通ったSQLを提出します。目安の時間に制限はありません。すべてのレッスン、知識問題、課題を終えてから次へ進みます。

検索文を1問ずつ実行します。 採点には手元のPostgreSQL（PGlite）を使います。例のほか、値や件数などが異なるデータで同じ依頼を確認します。行の並び順は自由です。

## 解説と知識問題

### 1　値が一致する行を選ぶ

- [1-1-1 残す行を決める](modules/u01-match/l1-match/t1-start/slides.md)　WHEREに書いた条件が成り立つ行だけが検索結果に残ります。
- [1-1-2 文字を条件にする](modules/u01-match/l1-match/t2-apply/slides.md)　文字列の値を比べるときは、値を半角の一重引用符で囲みます。
- [知識問題](modules/u01-match/l1-match/knowledge.md)

### 2　境界を決める

- [2-1-1 ちょうどを含める](modules/u02-boundary/l1-boundary/t1-start/slides.md)　以上は >=、以下は <= で、どちらも境界と同じ値を含みます。
- [2-1-2 境界を含めない比較](modules/u02-boundary/l1-boundary/t2-apply/slides.md)　未満は <、より大きいは > で、境界と同じ値を除きます。
- [知識問題](modules/u02-boundary/l1-boundary/knowledge.md)

### 3　条件を重ねる

- [3-1-1 両方を満たす行](modules/u03-range/l1-range/t1-start/slides.md)　ANDで結ぶと、両方の条件が成り立つ行が残ります。
- [3-1-2 上限を次の区分に渡す](modules/u03-range/l1-range/t2-apply/slides.md)　下限を含み上限を除く範囲にすると、隣り合う区分の境界が重なりません。
- [知識問題](modules/u03-range/l1-range/knowledge.md)

### 4　どちらかを満たす行を選ぶ

- [4-1-1 二つの候補を選ぶ](modules/u04-choices/l1-choices/t1-start/slides.md)　ORで結ぶと、少なくとも片方の条件が成り立つ行が残ります。
- [4-1-2 共通の条件をかける](modules/u04-choices/l1-choices/t2-apply/slides.md)　ANDとORが混ざるときは、候補を括弧でまとめてから共通条件を付けます。
- [4-1-3 まとめて除く](modules/u04-choices/l1-choices/t3-check/slides.md)　NOTを括弧の前に置くと、括弧の中の条件全体の真偽を反転できます。
- [知識問題](modules/u04-choices/l1-choices/knowledge.md)

### 5　候補や文字で探す

- [5-1-1 候補を並べる](modules/u05-patterns/l1-patterns/t1-start/slides.md)　INを使うと、同じ列の値が候補のどれかに一致するかを判定できます。
- [5-1-2 名前の一部で探す](modules/u05-patterns/l1-patterns/t2-apply/slides.md)　LIKEのパターンで % は0文字以上、_ はちょうど1文字に一致します。
- [知識問題](modules/u05-patterns/l1-patterns/knowledge.md)

### 6　未登録を区別する

- [6-1-1 未確認の印を探す](modules/u06-nulls/l1-nulls/t1-start/slides.md)　値のない状態を示すNULLは、IS NULLで調べます。
- [6-1-2 入力済みの値を区別する](modules/u06-nulls/l1-nulls/t2-apply/slides.md)　IS NOT NULLは、0や空文字も入力済みの値として扱います。
- [知識問題](modules/u06-nulls/l1-nulls/knowledge.md)

### 7　対象の注文を選ぶ

- [7-1-1 判定する列を決める](modules/u07-target/l1-target/t1-start/slides.md)　依頼文を読み、行を選ぶための項目と、相手に渡す項目を分けます。
- [7-1-2 残る番号を検算する](modules/u07-target/l1-target/t2-apply/slides.md)　条件を一つずつ元の表に当て、最後に残った番号を結果と照合します。
- [知識問題](modules/u07-target/l1-target/knowledge.md)

[コース設計](../../../../docs/curriculum/08-sql-course-proposal.md)と[ステージをまたぐ出題例](../../../../docs/curriculum/08-sql-integrated-exercises.md)も参照できます。
