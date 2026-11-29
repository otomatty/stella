---
sourceRefs: [SRC-claude-docs-stop-reasons-20261031, SRC-claude-docs-refusals-20261031, SRC-claude-docs-stop-vs-errors-20261031, SRC-claude-docs-errors-20261031]
---
# レッスン2-2 止まった理由

## このレッスンの目標

- [ ] stop_reason の主な値と意味を言えます。
- [ ] 途中で切れた応答を見分けて扱えます。
- [ ] 拒否された応答を、エラーと分けて扱えます。
- [ ] stop_reason と HTTP のエラーを、分けて扱えます。

## 2-2-1 止まった理由で分ける

> **応答の処理は、stop_reason の値ごとに分けます。**

stop_reason は、応答が止まった理由を表す項目です。受け取った応答をいつも完成した答えとして扱うと、途中で切れた応答や断られた応答も同じに見えてしまいます。応答の処理は、stop_reason の値で分けます。

```js
switch (response.stop_reason) {
  case "end_turn": return showAnswer(response);
  case "max_tokens": return showTruncated(response);
  default: return showError(response);
}
```

主な値は次のとおりです。end_turn は、Claude が答えを自然に終えたことを表します。

| 値 | 起きること | すること |
| --- | --- | --- |
| end_turn | 答えを終えた | 応答を使う |
| max_tokens | 出力の上限に届いた | 上限を上げるか、続きを書かせる |
| stop_sequence | 指定した区切りの文字列が出た | どの区切りで止まったかを読む |
| tool_use | ツールを呼びたい | ツールを実行して結果を返す |
| pause_turn | サーバー側のツールの繰り返しが上限に届いた | 応答をそのまま返して続けさせる |
| refusal | 答えるのを断った | 拒否として扱う |
| model_context_window_exceeded | コンテキストウィンドウがいっぱいになった | 途中で切れたものとして扱う |

ツールに関わる値は、ツール使用の単元で詳しく扱います。知らない値が来たときに、ほかの値の扱いへ混ぜないことも大切です。

## 2-2-2 上限で切れた応答

> **stop_reason が max_tokens の応答は、途中で切れています。**

max_tokens で止まった応答は、文の途中や JSON の途中で切れています。完成した答えとして使うと、表示が途切れたり、JSON として読めずにエラーになったりします。

```js
if (response.stop_reason === "max_tokens") {
  return { truncated: true, text: textOf(response) };
}
```

切れたときは、max_tokens を上げて送り直すか、受け取った分に続けて書かせます。コンテキストウィンドウがいっぱいで止まった応答(model_context_window_exceeded)も、途中で切れたものとして扱います。

## 2-2-3 拒否された応答

> **stop_reason が refusal の応答は、エラーではなく拒否として扱います。**

Claude が答えるのを断ると、stop_reason が refusal の応答が返ります。拒否は HTTP のエラーではなく、HTTP 200 の普通の応答として返るので、例外の処理だけでは気づけません。

```json
{ "content": [], "stop_reason": "refusal",
  "stop_details": { "type": "refusal", "category": "cyber", "explanation": "…" } }
```

stop_details は拒否の理由を表します。category は理由の分類、explanation は人が読む説明です。explanation の文は変わることがあるので、表示に使い、中身で分岐しません。どちらも null のことがあります。拒否されたことは利用者に伝え、必要なら別のモデルで送り直します。

## 2-2-4 エラーではない止まり方

> **stop_reason は成功した応答が止まった理由で、HTTP のエラーとは分けて扱います。**

stop_reason(2-2-1)は、成功した応答の本文に入る値で、生成がなぜ止まったかを表します。HTTP のエラー(2-3-1)は、リクエストの処理そのものが失敗したことを表し、4xx か 5xx のステータスと、エラーの内容が返ります。

| | stop_reason | HTTP のエラー |
| --- | --- | --- |
| 届くもの | 成功した応答(Claude の本文が入る) | 4xx・5xx のステータスと、エラーの内容 |
| 例 | `end_turn`・`max_tokens`・`tool_use`・`refusal` | 400・429・529 |
| 扱い | 値ごとに処理を分ける | 一時的なもの(429・529 など)だけを送り直す |

取り違えると、次のような誤りになります。

- 拒否(`refusal`)を例外の処理で拾おうとする。拒否は HTTP 200 の応答で届くので、例外にはなりません。
- `max_tokens` で切れた応答を、429 と同じように同じ設定のまま送り直す。同じ上限では、また切れます。`max_tokens` を上げるか、続きを書かせます。
- 529 のエラーを、`stop_reason` の分岐の中で待つ。エラーのときは応答がないので、`stop_reason` は読めません。

## もっと知りたい人へ

- [Stop reasons and fallback](https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons) — stop_reason の値と、値ごとの扱い方(英語)
- [Refusals and fallback](https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback) — 拒否の応答の形と、別のモデルでの送り直し(英語)

知識問題で、このレッスンの内容を確かめます。単元の課題「止まった理由で処理を分ける」は、課題一覧の「VS Code で開く」から取り組みます。
