---
sourceRefs: [SRC-claude-docs-streaming-20261031, SRC-claude-docs-batch-20261031, SRC-claude-docs-batch-usage-20261031]
---
## 知識問題

### Q1. 社内の問い合わせ画面で、長い回答を利用者が待っています。もう一方で、1 か月分の問い合わせ 5 万件の要約を、来週の会議までに作ります。組み合わせとして適切なものはどれですか？
<!-- kind: single; skills: claude-streaming, claude-batches; topic: t1-stream-or-batch -->

- A. 画面の回答はストリーミングで、5 万件の要約はバッチで送る
- B. どちらもバッチで送り、費用を半額にする
- C. どちらもストリーミングで、1 件ずつ送る

<details>
<summary>解答</summary>

**A** — 人が待っている応答はストリーミングで届いた順に出し、急がない大量の処理はバッチで半額にします。画面の回答をバッチにすると、利用者を待たせます。

</details>

### Q2. バッチの中のリクエストに stream: true を書くと、結果が少しずつ届きます。
<!-- kind: boolean; skills: claude-batches; topic: t1-stream-or-batch -->

- A. 正しい
- B. 誤り

<details>
<summary>解答</summary>

**B** — バッチのリクエストには stream: true を書けず、書くと検証のエラーになります。バッチの結果は 1 つのファイルで返ります。

</details>

### Q3. Message Batches API に向く処理はどれですか？
<!-- kind: single; skills: claude-batches; topic: t2-batch-when -->

- A. 毎晩の、問い合わせ 5,000 件の分類
- B. チャット画面で、利用者の質問にすぐ答える
- C. 1 件の短い翻訳を、すぐに表示する

<details>
<summary>解答</summary>

**A** — 急がない大量の処理に向きます。結果が出るまで時間がかかることがあるので、すぐに答えを返す画面には向きません。

</details>

### Q4. Message Batches API の料金は、通常の料金のどれくらいですか？
<!-- kind: single; skills: claude-batches; topic: t3-batch-price -->

- A. 50%
- B. 同じ
- C. 2 倍

<details>
<summary>解答</summary>

**A** — 入力と出力のトークンが、どちらも通常の料金の 50% です。

</details>

### Q5. バッチの結果は、送ったリクエストと同じ順に並んで返ります。
<!-- kind: boolean; skills: claude-batches; topic: t4-batch-results -->

- A. 正しい
- B. 誤り

<details>
<summary>解答</summary>

**B** — 順は保たれないので、custom_id で元のリクエストと結びます。

</details>

### Q6. バッチの結果の種類のうち、課金されないものをすべて選んでください。
<!-- kind: multiple; skills: claude-batches; topic: t4-batch-results -->

- A. errored
- B. canceled
- C. expired
- D. succeeded

<details>
<summary>解答</summary>

**A, B, C** — 応答が作られなかったリクエストは課金されません。

</details>

### Q7. バッチを送った直後に、結果を受け取れるのはどんなときですか？
<!-- kind: single; skills: claude-batches; topic: t4-batch-results -->

- A. すべてのリクエストが終わったときか、24 時間たったときの早いほう
- B. 送った直後にいつでも
- C. 29 日たったとき

<details>
<summary>解答</summary>

**A** — 多くのバッチは 1 時間以内に終わります。29 日は、結果を取り出せる期間です。

</details>
