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

### Q6. ネット書店の担当者は、商品紹介の下書きを夜間バッチで作っています。翌朝の集計表では、応答が作られなかった処理まで課金対象に入っていました。問題のバッチには、次の4行が入っています。このバッチで課金対象として集計する行はどれですか。
<!-- kind: single; skills: claude-batches; topic: t4-batch-results; exam: D2.1 -->

```text
custom_id=book-17  result.type=succeeded
custom_id=book-24  result.type=errored
custom_id=book-31  result.type=canceled
custom_id=book-42  result.type=expired
```

- A. book-17 と book-24。成功とエラーの終了行を数える
- B. 該当なし。期限切れの行があるのでバッチ全体を集計から外す
- C. book-17 のみ。実際に下書きの応答が作られた行を数える
- D. book-17、book-24、book-31、book-42。送った全行を数える

<details>
<summary>解答</summary>

**C** — 応答が作られなかったリクエストには課金されません。結果の種類を見ると、下書きの応答がある `succeeded` は book-17 だけです。

- 「成功とエラーの終了行」: エラーも処理結果なので、実行状況の集計には含められます。`errored` の book-24 には下書きの応答がなく、課金対象には入りません。
- 「バッチ全体を集計から外す」: 全件そろったバッチだけを納品する運用なら、期限切れを見て対象外と判断できます。課金の集計では、期限切れと同じバッチにある book-17 の成功分も数えます。
- 「送った全行を数える」: 送信した仕事の総数を数えるには使えます。キャンセルを含む、応答が作られなかった行まで課金対象に入れてしまいます。

D2.1 Messages APIの仕組み ／ 復習: 2-5-4「バッチの結果を受け取る」

</details>

### Q7. ネット書店は、翌日の棚卸しに使う分類結果をバッチで作っています。画面の通知が前回は遅すぎたため、運用チームが通知の時点を見直しています。開始時刻と処理の観測結果は次のとおりです。今回のバッチの結果を取得できる最初の時点として、画面はどれを案内しますか。
<!-- kind: single; skills: claude-batches; topic: t4-batch-results; exam: D2.1 -->

```text
19:30  バッチ送信（120件）
20:00  119件終了、1件処理中
20:10  120件すべて終了
```

- A. 19:30。バッチの送信が受理された時点を使う
- B. 20:00。大半の分類が終わった時点を使う
- C. 翌日19:30。送信から24時間たった時点を使う
- D. 20:10。最後の分類まで終わった時点を使う

<details>
<summary>解答</summary>

**D** — バッチの結果は、全リクエストが終わるか、24時間たった時点で取得できます。この記録では全件が20:10に終わっているので、そこから取得できます。

- 「バッチの送信が受理された時点」: 受付直後に処理が始まることは利用者へ知らせられます。受付は結果の準備完了を示さず、この時点では分類結果を取得できません。
- 「大半の分類が終わった時点」: 進み具合の案内には使える情報です。20:00にはまだ1件が処理中なので、バッチの結果はそろっていません。
- 「送信から24時間たった時点」: 24時間は、すべての処理が終わらない場合も結果を取得できる時点です。今回の完了はそれより早いので、最初の取得時点は翌日まで延びません。

D2.1 Messages APIの仕組み ／ 復習: 2-5-4「バッチの結果を受け取る」

</details>
