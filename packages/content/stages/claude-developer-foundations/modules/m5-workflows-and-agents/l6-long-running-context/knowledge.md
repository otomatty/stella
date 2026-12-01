---
sourceRefs: [SRC-claude-docs-context-windows-20261031, SRC-anthropic-context-engineering-20261031, SRC-claude-docs-compaction-20261031, SRC-claude-developer-guide-v11-20261118, SRC-claude-docs-context-editing-20261126, SRC-claude-docs-manage-tool-context-20261126, SRC-claude-code-sdk-subagents-20261031, SRC-anthropic-multi-agent-research-20261126, SRC-claude-code-best-practices-20261126, SRC-claude-docs-memory-tool-20261126]
---
## 知識問題

### Q1. コンテキストウィンドウに収まるなら、関係のありそうな資料はすべて入れたほうが答えは正確になります。
<!-- kind: boolean; skills: claude-context-management; topic: t1-high-signal -->

- A. 正しい
- B. 誤り

<details>
<summary>解答</summary>

**B** — トークンが増えるほど、中の情報を正しく思い出す力は落ちます。結果に効く情報だけを入れます。

</details>

### Q2. 大量のファイルを扱うエージェントに、すべてを先に入れず、要るときに読ませる方法はどれですか？
<!-- kind: single; skills: claude-context-management; topic: t1-high-signal -->

- A. ファイルの場所のような目印だけを持たせ、ツールで必要な分だけ読ませる
- B. すべてのファイルを 1 つにつなげて system に入れる
- C. ファイルの名前を伏せて渡す

<details>
<summary>解答</summary>

**A** — 先に全部を入れるより時間はかかりますが、コンテキストを小さく保てます。

</details>

### Q3. 長い会話を枠の中に保つ方法として正しいものをすべて選んでください。
<!-- kind: multiple; skills: claude-context-management; topic: t3-prune-tool-results -->

- A. 圧縮で、古いやり取りを Claude が書いた要約に置き換える
- B. コンテキストの編集で、古いツールの結果を消す
- C. プロンプトキャッシュを使い、枠に数えないようにする

<details>
<summary>解答</summary>

**A, B** — キャッシュした前半も枠に数えます。

</details>

### Q4. 保証の判定に使える入力は残り 2,000 トークンです。購入時の条項は 700、受付時の商品状態は 200、再取得できる過去の類似案件は 1,900 トークンです。後で判定根拠を照合する必要があります。何を引き継ぎますか？
<!-- kind: single; skills: claude-context-management; topic: t1-high-signal -->

- A. 類似案件を全部残し、足りない条項は判断時に推測する
- B. 購入時の規約のバージョン・該当条項と商品状態を残し、類似案件は必要時に再取得する
- C. 過去の類似案件と商品状態だけを残し、どの規約を使ったかは最新の規約から推定する

<details>
<summary>解答</summary>

**B** — 購入時の条項と状態は合計 900 トークンで収まり、その注文の根拠を確認できます。類似案件を優先すると、適用した条項を失います。類似案件と商品状態を両方残す案は 2,100 トークンになり、枠も超えます。

</details>

### Q5. 在庫の会話に確認済み商品の検索結果が溜まり、照合条件を見落とします。直近の商品は引き続き参照します。どの対策を選びますか？
<!-- kind: single; skills: claude-context-management; topic: t3-prune-tool-results -->

- A. 大きな枠のモデルに替え、調査済みの一覧も渡し続ける
- B. コンテキストを編集し、直近のツール使用を残して古い結果を外す
- C. 検索結果を含む履歴をキャッシュし、同じ量を毎回読ませる

<details>
<summary>解答</summary>

**B** — 増えているのは古い検索結果です。直近の結果を指定して残し、確認が済んだ結果を編集の対象にします。

</details>

### Q6. アプリに多数の部署のツールが登録され、一つの依頼で使うのは数個です。会話が始まる前からツール定義が枠を占めます。何を変えますか？
<!-- kind: single; skills: claude-context-management; topic: t3-prune-tool-results -->

- A. ツール結果の保持数を少なくする
- B. 最初の依頼に部署名を繰り返して書く
- C. ツール検索を使い、必要になった定義を後から読み込む

<details>
<summary>解答</summary>

**C** — この例で枠を使っているのは結果より前に入る定義です。ツール検索なら使う定義を後から読み込めます。

</details>

### Q7. 統計調査を分けましたが、サブエージェントが表を全部報告し、親の文脈が再び埋まります。数値の出どころを残すにはどう頼みますか？
<!-- kind: single; skills: claude-agent-sdk; topic: t4-isolate-research -->

- A. 採用した数値・年・出典を各地域 1 行にし、明細はファイルに保存して場所を返すよう頼む
- B. 同じ調査をもう一つのサブエージェントに任せ、二つの報告を親で照合する
- C. 出典と表を返さず、地域別の数値だけを報告するよう頼む

<details>
<summary>解答</summary>

**A** — 親が使う形式を決めると、出典を残しつつ報告を短くできます。明細は必要になったときにファイルから読めます。

</details>

### Q8. 休業日の行を除くよう 2 回直しましたが、同じ行が出ます。新たに使うべき営業日カレンダーを特定できました。次はどう進めますか？
<!-- kind: single; skills: claude-context-management; topic: t5-start-fresh -->

- A. 現在の会話を圧縮し、見つけた条件を加えず同じ依頼を送る
- B. 新しいセッションで、参照するカレンダーと除外を確かめるテストを指定する
- C. 現在の会話で、休業日を除くよう強調して三度目の修正を頼む

<details>
<summary>解答</summary>

**B** — 新しい会話に確かめた条件と完了の基準を渡せば、失敗したやり取りを引き継がずに再出発できます。

</details>

### Q9. 同じ調査を圧縮して続けると、途中で指定した対象範囲と判定に使う表が要約から落ちました。どう対処しますか？
<!-- kind: single; skills: claude-context-management; topic: t5-start-fresh -->

- A. 枠の大きいモデルに替え、圧縮後の要約だけをそのまま渡す
- B. 要約の読み込みにキャッシュを使い、同じ文脈を安く繰り返す
- C. 対象範囲を言い直し、判定に使う表をもう一度渡す

<details>
<summary>解答</summary>

**C** — 次の判断に必要な範囲と資料を渡し直します。枠の大きさや費用を変えても、要約に入っていない情報は戻りません。

</details>

### Q10. 毎朝、新しいセッションで点検を続けます。昨日の確認済み範囲と保留の理由を引き継ぐにはどうしますか？
<!-- kind: single; skills: claude-context-management; topic: t6-persist-memory -->

- A. 確認済み範囲・保留・次の作業を節目でファイルに書き、朝の依頼で読ませる
- B. 前日の最後に「明日のために覚えて」と書き、新しい依頼は「続けて」だけにする
- C. 前日と同じ件数を調べさせ、重複する結果は朝の集計で除外する

<details>
<summary>解答</summary>

**A** — 新しい会話が読める場所に進捗と保留を書けば、確認済みの部分を調べ直さずに済みます。

</details>
