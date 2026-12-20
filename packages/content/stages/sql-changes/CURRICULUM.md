# SQL実践 08 データを安全に変更する

使い捨ての練習用データベースで登録・訂正・削除を行います。対象外の行を保ち、変更を取り消した場合も検算します。　[前のステージ](../sql-analysis/CURRICULUM.md)を終えてから進みます。

## 到達目標

対象の事前確認から訂正と履歴の記録、失敗時の取り消し、変更後の検算まで行える。

## 図で確かめること

変更する番号と現在の状態を先に照合します。操作前、追加直後、取り消し後の3つの表を紙に書き、実行結果と比べましょう。

[状態も照合する](modules/u01-precheck/tasks/precheck/statements/q02.md)　／　[試して取り消す](modules/u02-trial/tasks/trial/statements/q03.md)。VS Codeの課題パネルとWebの問題文では、図を拡大できます。「手がかり」の復習問題で前の操作を試し、確認A・Bでは図を見ずに別の依頼を解きます。

## 単元と実技

各単元の知識問題は5問です。実技では表と列を読み取り、例で予想してから実行し、修正や条件の変更を試します。末尾の確認A・Bは解き方を指定しません。各問の表は独立しているので、前の答案やデータは必要ありません。

| 単元 | 題 | できるようになること | 実技数 | 確認A | 確認B |
| --- | --- | --- | ---: | --- | --- |
| 1 | [変更前に止まれるようにする](modules/u01-precheck) | 変更先、承認された番号、現在の状態、予定件数を照合し、変更を見送る理由を説明できる | 7 | 受付コードも一致するか | 訂正対象のレシート |
| 2 | [試して取り消す](modules/u02-trial) | 練習表に1行を登録して読み直し、取り消しと確定の違いを確認できる | 8 | 棚への仮登録 | 新しい識別札 |
| 3 | [狙った行だけを直す](modules/u03-update) | 元の状態を条件に1件を更新し、実際の変更行と再実行時の0件を確認できる | 7 | 在庫の数え直し | 修理の見積を登録する |
| 4 | [取り消しと削除を使い分ける](modules/u04-delete) | 履歴を残す取消と、廃棄が認められた仮登録の削除を区別できる | 7 | 注記のある行を守る | 空の取込候補を破棄する |
| 5 | [複数の変更をまとめる](modules/u05-atomic) | 変更したときだけ履歴を作り、途中で失敗しても一方だけが残らない処理を書ける | 7 | 棚卸しと履歴 | 許可申請の承認 |
| 6 | [訂正後の影響を報告する](modules/u06-impact) | 訂正と履歴を確定し、顧客別、月別、前月差への影響を検算できる | 8 | 訂正してから全体を再集計 | 割引の訂正と店舗別報告 |

## VS Codeでの確認と提出

1. [初回の手順](../sql-select/modules/u01-first-query/l1-table/steps.md)に沿って準備し、Webの問題で「VS Code で開く」を選びます。
2. 問題の `src/<問題ID>/answer.sql` にSQLを書き、保存して「実行して結果を見る」で確認します。指定された列名と順序、元の表との対応、同じ値の行の数を見比べます。
3. 「確認して提出」で採点に通ったSQLを提出します。目安の時間に制限はありません。すべてのレッスン、知識問題、課題を終えてから次へ進みます。

変更は練習用の表に限ります。対象外の行と、取り消し後の状態も調べます。 採点には手元のPostgreSQL（PGlite）を使います。例のほか、値や件数などが異なるデータで同じ依頼を確認します。行の並び順は指定されたときに採点します。

## 解説と知識問題

### 1　変更前に止まれるようにする

- [1-1-1 触る前に番号を読む](modules/u01-precheck/l1-precheck/t1-start/slides.md)　作業する場所と依頼を確かめ、変更する前に候補を検索します。
- [1-1-2 予定と違ったら保留する](modules/u01-precheck/l1-precheck/t2-apply/slides.md)　対象が予定より多くても少なくても、理由が分かるまで変更を保留します。
- [知識問題](modules/u01-precheck/l1-precheck/knowledge.md)

### 2　試して取り消す

- [2-1-1 登録する列と値をそろえる](modules/u02-trial/l1-trial/t1-start/slides.md)　INSERT INTOの列とVALUESの値は、左から順番に対応します。
- [2-1-2 試した登録を取り消す](modules/u02-trial/l1-trial/t2-apply/slides.md)　BEGINからROLLBACKまでの未確定の変更はまとめて取り消せます。
- [2-1-3 確認した変更を確定する](modules/u02-trial/l1-trial/t3-check/slides.md)　COMMITでトランザクションの変更を確定します。
- [知識問題](modules/u02-trial/l1-trial/knowledge.md)

### 3　狙った行だけを直す

- [3-1-1 元の値を条件に書く](modules/u03-update/l1-update/t1-start/slides.md)　UPDATEで対象の表を選び、SETで変える値、WHEREで対象の行を指定します。
- [3-1-2 変えた行を受け取る](modules/u03-update/l1-update/t2-apply/slides.md)　PostgreSQLのRETURNINGで、実際に変更した行の列を受け取れます。
- [知識問題](modules/u03-update/l1-update/knowledge.md)

### 4　取り消しと削除を使い分ける

- [4-1-1 履歴を残して対象から外す](modules/u04-delete/l1-delete/t1-start/slides.md)　過去の取引を残したいときは、状態を変えて通常の検索対象から外せます。
- [4-1-2 廃棄できる仮データだけを消す](modules/u04-delete/l1-delete/t2-apply/slides.md)　DELETEは条件に合う行を消すため、範囲と他の表からの参照を先に確かめます。
- [知識問題](modules/u04-delete/l1-delete/knowledge.md)

### 5　複数の変更をまとめる

- [5-1-1 変更行を次の登録に渡す](modules/u05-atomic/l1-atomic/t1-start/slides.md)　PostgreSQLではWITH内の変更が返した行を、そのまま別の表に登録できます。
- [5-1-2 途中で失敗したら戻す](modules/u05-atomic/l1-atomic/t2-apply/slides.md)　一緒に成功する必要がある操作を、一つのトランザクションにまとめます。
- [5-1-3 二人の変更が重なったら](modules/u05-atomic/l1-atomic/t3-check/slides.md)　同じ記録を別の担当者も扱う場合、検索時の情報だけで更新の成否を決められません。
- [知識問題](modules/u05-atomic/l1-atomic/knowledge.md)

### 6　訂正後の影響を報告する

- [6-1-1 変わった記録と変わらない記録を追う](modules/u06-impact/l1-impact/t1-start/slides.md)　対象の番号と履歴を照合してから、同じ条件の帳票で変更前後を比較します。
- [6-1-2 翌月の増減にも目を向ける](modules/u06-impact/l1-impact/t2-apply/slides.md)　前月の金額が直ると、当月の金額が同じでも前月差は変わります。
- [知識問題](modules/u06-impact/l1-impact/knowledge.md)

[コース設計](../../../../docs/curriculum/08-sql-course-proposal.md)と[ステージをまたぐ出題例](../../../../docs/curriculum/08-sql-integrated-exercises.md)も参照できます。
