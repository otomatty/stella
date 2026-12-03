---
sourceRefs: [SRC-claude-docs-stop-reasons-20261031, SRC-claude-docs-refusals-20261031, SRC-claude-docs-stop-vs-errors-20261031, SRC-claude-docs-errors-20261031]
---
## 知識問題

### Q1. stop_reason が end_turn の応答は、どういう状態ですか？
<!-- kind: single; skills: claude-stop-reason; topic: t1-branch-by-stop-reason -->

- A. Claude が答えを自然に終えた
- B. 出力の上限に届いて止まった
- C. Claude がツールを呼びたい

<details>
<summary>解答</summary>

**A** — end_turn は、答えを自然に終えたことを表します。出力トークンの上限に達した場合は max_tokens、ツールを呼ぶ場合は tool_use です。

</details>

### Q2. 応答を JSON として読もうとしたら、閉じかっこが無くてエラーになりました。stop_reason を見ると max_tokens でした。適切な対応はどれですか？
<!-- kind: single; skills: claude-stop-reason; topic: t2-max-tokens-stop -->

- A. max_tokens を上げて送り直すか、続きを書かせる
- B. 閉じかっこを足して読む
- C. 同じ max_tokens のまま、同じリクエストを送り直す

<details>
<summary>解答</summary>

**A** — max_tokens で止まった応答は途中で切れています。上限を上げて送り直すか、受け取った分に続けて書かせます。

</details>

### Q3. stop_reason が refusal の応答について、正しいものをすべて選んでください。
<!-- kind: multiple; skills: claude-stop-reason; topic: t3-refusal -->

- A. HTTP 200 の普通の応答として返る
- B. 例外として投げられるので、catch で受け取れる
- C. stop_details に拒否の理由が入る
- D. explanation の文の中身で処理を分ける

<details>
<summary>解答</summary>

**A, C** — 拒否はエラーではなく HTTP 200 の応答です。stop_details の explanation は変わることがあるので、表示に使い、中身で分岐しません。

</details>

### Q4. コンテキストウィンドウがいっぱいで止まった応答(model_context_window_exceeded)は、途中で切れたものとして扱います。
<!-- kind: boolean; skills: claude-stop-reason; topic: t2-max-tokens-stop -->

- A. 正しい
- B. 誤り

<details>
<summary>解答</summary>

**A** — 公式ドキュメントは、この応答を途中で切れたものとして扱うよう案内しています。

</details>

### Q5. ネット書店の担当者は、注文返信の下書き画面に運用ログを足しています。現状は、下書きを表示できなかった依頼をすべて「API エラー」と記録します。調べると、画面が同じ表示にした2件の応答は次のとおりでした。どちらも下書きとして採用しないとき、API がどう応えたかを正確に残す記録はどれですか。
<!-- kind: single; skills: claude-stop-reason, claude-api-errors; topic: t4-stop-reason-or-error; exam: D2.1 -->

```text
注文 R17: HTTP 200、stop_reason="refusal"
注文 R24: HTTP 400、type="error"
```

- A. R17 と R24 をどちらも、モデルが生成を拒否した記録に入れる
- B. R17 と R24 をどちらも、API がリクエストを受け付けなかった記録に入れる
- C. R17 は生成を拒否した応答、R24 はリクエストのエラーとして記録する
- D. R17 は下書きの生成完了、R24 はリクエストのエラーとして記録する

<details>
<summary>解答</summary>

**C** — R17 の HTTP 200 では API が応答を返しており、`stop_reason: "refusal"` が生成を拒否したことを示します。R24 では HTTP 400 のエラーが返っており、生成を止めた理由としては集計できません。

- 「どちらも、モデルが生成を拒否」: 下書きが出ないという画面上の結果は共通です。R24 には拒否を示す応答がなく、リクエストのエラーを生成の拒否と取り違えます。
- 「どちらも、API がリクエストを受け付けなかった」: 運用ログで失敗をまとめて調べたい場合には便利です。R17 の HTTP 200 と `refusal` は受理された結果なので、受付時のエラーとしては数えられません。
- 「R17 は下書きの生成完了」: HTTP 200 を見れば API 呼び出しの成功を判別できます。応答の停止理由を無視すると、拒否された依頼でも下書きが完成したと記録してしまいます。

D2.1 Messages APIの仕組み ／ 復習: 2-2-4「エラーではない止まり方」・2-2-3「拒否された応答」

</details>

### Q6. ネット書店のチームは、返金手順の下書きがそろわなかった依頼を再処理します。今の実装は、完成品を保存できなければすべて同じ設定で送り直します。次の2件では、片方にだけ途中までの下書きが届きました。それぞれの失敗理由に直接対処する再処理はどれですか。
<!-- kind: single; skills: claude-stop-reason, claude-api-errors; topic: t4-stop-reason-or-error; exam: D2.1 -->

```text
注文 R31: HTTP 529、下書きなし
注文 R42: HTTP 200、max_tokens=128、stop_reason="max_tokens"、手順の途中まで
```

- A. R31 と R42 の両方を、時間を置いて同じ設定のまま送り直す
- B. R31 は時間を置いて送り、R42 は出力上限を上げて送り直す
- C. R31 は出力上限を上げ、R42 は時間を置いて同じ設定で送り直す
- D. R31 は時間を置いて送り、R42 は届いた手順をそのまま確定する

<details>
<summary>解答</summary>

**B** — R31 の HTTP 529 は一時的な混雑を示すので、時間を置くと通ることがあります。R42 は出力上限に届いて止まった応答なので、上限を上げて送り直すと、手順の続きまで書ける余地が増えます。

- 「両方を、時間を置いて」: 混雑で失敗した R31 には時間を置く方法が合っています。R42 の上限は変わらないため、送り直しても再び途中で切れうる状態です。
- 「R31 は出力上限を上げ」: 本文が上限で切れた場合は、出力枠を広げる変更が役立ちます。R31 は混雑のエラーで、R42 こそ枠を変えないと同じ原因が残ります。
- 「届いた手順をそのまま確定」: 届いた部分を再利用すれば、もう一度生成する手間は省けます。R42 は手順の途中までしか届いていないので、完成した下書きとしては使えません。

D2.1 Messages APIの仕組み ／ 復習: 2-2-4「エラーではない止まり方」・2-2-2「上限で切れた応答」

</details>
