---
sourceRefs: [SRC-claude-docs-cache-prefix-checking-20261126, SRC-claude-docs-cache-invalidation-20261126, SRC-claude-docs-cache-diagnostics-20261126]
---
## 知識問題

### Q1. 備品の貸出アプリは、共通のツールと指示、日に数回更新する契約先の資料、その回の質問を順に送ります。質問の末尾にだけ区切りがあり、毎回書き込みになります。資料を更新した直後にも共通部分を読み込み、同じバージョンへの次の質問では資料まで読み込むには、どこに区切りを置きますか？
<!-- kind: single; skills: claude-prompt-caching; topic: t1-layered-breakpoints -->

- A. 質問の末尾に置いたまま、有効期間を 1 時間にする
- B. 共通の指示の末尾と、契約先の資料の末尾に置く
- C. 契約先の資料の末尾にだけ置き、資料更新時は共通部分ごと書き込む

<details>
<summary>解答</summary>

**B** — 共通部分の書き込み位置があれば、資料が変わってもそこまで読み込めます。同じバージョンへの質問が続けば、資料の末尾まで一致します。

</details>

### Q2. 修理のチャットでは履歴を書き換えず、先ほど送った 12 番のブロックまでをキャッシュに書いています。次のターンで 6 ブロック増えました。期限内に、前回の記録を読み、新しい末尾まで書き込むにはどうしますか？
<!-- kind: single; skills: claude-prompt-caching; topic: t2-rolling-breakpoint -->

- A. 12 番にだけ区切りを残し、新しい 6 ブロックもそこから書き込ませる
- B. 先に送った 12 ブロックを要約して置き換え、18 番に区切りを置く
- C. 履歴を保ったまま、18 番に区切りを移す

<details>
<summary>解答</summary>

**C** — 18 番からさかのぼれば、20 か所の範囲に前回の 12 番が入ります。12 番までを読み込み、13〜18 番を追加で書き込めます。

</details>

### Q3. 設備の点検案内を 10 秒おきに試しています。キャッシュの書き込みはあるのに、読み込みは 0 です。診断は system_changed を返しました。どこから調べますか？
<!-- kind: single; skills: claude-prompt-caching; topic: t3-find-cache-miss -->

- A. system を前回と比べ、毎回入る時刻などを探す
- B. キャッシュの有効期間を 1 時間に延ばしてから、同じ間隔で送り続ける
- C. system の最後に「前回の内容を使ってください」と足す

<details>
<summary>解答</summary>

**A** — 診断が指しているのは system の差です。時刻などが区切りより前にあれば、そこから一致しなくなります。置き場所を直し、使用量で読み込みを確かめます。

</details>
