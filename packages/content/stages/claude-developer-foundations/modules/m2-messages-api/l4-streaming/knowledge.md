---
sourceRefs: [SRC-claude-docs-streaming-20261031, SRC-claude-docs-errors-long-requests-20261031, SRC-claude-docs-streaming-deltas-20261031, SRC-claude-docs-stop-reasons-20261031, SRC-claude-docs-handle-stream-errors-20261126]
---
## 知識問題

### Q1. ストリーミングを使う理由として適切なものをすべて選んでください。
<!-- kind: multiple; skills: claude-streaming; topic: t1-show-as-it-arrives -->

- A. 長い回答を、届いた文字から順に表示できる
- B. max_tokens の大きいリクエストで、長く待つ通信が切られるのを避けられる
- C. 料金が通常の半額になる

<details>
<summary>解答</summary>

**A, B** — 料金が半額になるのは Message Batches API です。

</details>

### Q2. ストリーミングで、止まった理由(stop_reason)が届くイベントはどれですか？
<!-- kind: single; skills: claude-streaming; topic: t2-delta-events -->

- A. message_delta
- B. message_start
- C. content_block_start

<details>
<summary>解答</summary>

**A** — message_delta の delta.stop_reason に入ります。message_start の時点では、まだ止まっていません。

</details>

### Q3. 本文の続きの文字が入っているのはどれですか？
<!-- kind: single; skills: claude-streaming; topic: t2-delta-events -->

- A. content_block_delta の text_delta にある text
- B. content_block_stop の最後にある text
- C. 受信した ping イベントにある data

<details>
<summary>解答</summary>

**A** — 本文は text_delta の差分として順に届きます。ping は本文を運びません。

</details>

### Q4. 知らない種類のイベントが届いたら、エラーとして処理を止めます。
<!-- kind: boolean; skills: claude-streaming; topic: t2-delta-events -->

- A. 正しい
- B. 誤り

<details>
<summary>解答</summary>

**B** — 新しい種類のイベントが足されることがあるので、知らないイベントは読み飛ばします。

</details>

### Q5. 長い出力をファイルに保存するだけで、途中の表示は要りません。適切な受け取り方はどれですか？
<!-- kind: single; skills: claude-streaming; topic: t3-final-message -->

- A. SDK の stream を使い、finalMessage() でまとめた応答を待つ
- B. イベントを 1 つずつ自分で組み立てる
- C. max_tokens を大きくして、ストリーミングを使わずに待つ

<details>
<summary>解答</summary>

**A** — finalMessage() は中でストリーミングを使い、messages.create と同じ形の応答を返します。長い処理をストリーミングなしで待つと、応答の前に通信が切れる場合があります。

</details>

### Q6. ネット書店は、発送案内の下書きを受信しながら店員に見せています。画面は今、`content_block_stop` が来た時点で「保存可」にします。次の2件は本文の見た目が似ていますが、運用では最後まで生成できた案内だけを保存します。記録を基に、保存の可否をどこで決めますか。
<!-- kind: single; skills: claude-streaming; topic: t4-terminal-event; exam: D2.4 -->

```text
注文 R17: content_block_stop → message_delta(delta.stop_reason=end_turn) → message_stop
注文 R24: content_block_stop → message_delta(delta.stop_reason=max_tokens) → message_stop
```

- A. 最初の content_block_stop で末尾を見て、文が終わって見える記録を保存する
- B. 出力上限を広げ、message_stop が届いた記録を理由に関係なく保存する
- C. message_stop を待ち、控えた delta.stop_reason が end_turn の記録を保存する
- D. ストリーミングをやめ、本文が入った応答はすべて下書きとして保存する

<details>
<summary>解答</summary>

**C** — `content_block_stop` は個々のブロックの終わりなので、そこでは受信を続けます。`message_delta` で停止理由を控え、`message_stop` 到着後に判定すると、自然に終わった R17 だけを保存できます。

- 「最初の content_block_stop で末尾を見て」: 途中表示中に、読みやすい切れ目を見つける用途には使えます。文が終わって見えても上限で切れることがあり、停止理由より先に保存を許可してしまいます。
- 「出力上限を広げ」: 上限で切れる件数を減らせる場合があります。R24 のように `message_stop` まで届いた上限打ち切りを保存する判定は残ります。
- 「ストリーミングをやめ」: 受信しながら本文を扱う処理は簡素になります。本文は上限で切れた場合にも届くため、すべて保存すると中断した下書きが残ります。

D2.4 統合のレジリエンス ／ 復習: 2-4-4「応答の終わりを見分ける」

</details>

### Q7. ネット書店のチームは、返品案内を作る途中で「混雑」と表示された原因を調べています。画面は、受信した本文に「混雑」があれば混雑中断と判定していました。売場の混雑を案内する正常な返信もあるため、次の2件を照合しました。API が混み合ったと通知した記録だけを選ぶ判定はどれですか。
<!-- kind: single; skills: claude-streaming; topic: t5-stream-error; exam: D2.4 -->

```text
注文 R17: HTTP 200 → content_block_delta(delta.type=text_delta, delta.text="売場は混雑しています") → message_stop
注文 R24: HTTP 200 → error(error.type="overloaded_error")
```

- A. 本文に混雑という語があれば、受信完了後でも混雑中断にする
- B. HTTP が 529 の場合だけ、同じ記録の本文に関係なく混雑中断にする
- C. message_stop が届かなければ、エラーの種類を問わず混雑中断にする
- D. error イベントの error.type が overloaded_error の記録を混雑中断にする

<details>
<summary>解答</summary>

**D** — ストリーミングは HTTP 200 で始まった後でも、途中の `error` イベントで失敗を伝えます。R24 の `error.type` は `overloaded_error` なので API の混雑を示し、R17 の本文中の「混雑」は受信した案内の内容です。

- 「本文に混雑という語があれば」: 画面に既に届いている文字だけで判定できる方法です。R17 のように売場の状況を案内した正常な返信まで、API の混雑と判定してしまいます。
- 「HTTP が 529 の場合だけ」: ストリームが始まる前の HTTP 529 を見分けるのに使えます。途中で混雑した R24 は既に HTTP 200 で始まっているため、検出できません。
- 「message_stop が届かなければ」: 受信が終わらなかった記録を拾う目安にはなります。停止前の接続切断でも成立するため、API が混雑を通知した記録だけには絞れません。

D2.4 統合のレジリエンス ／ 復習: 2-4-5「途中で届くエラー」・2-4-4「応答の終わりを見分ける」

</details>
