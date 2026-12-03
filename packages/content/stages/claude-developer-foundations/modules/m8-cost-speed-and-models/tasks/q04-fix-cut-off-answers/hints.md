## ヒント1 方針

同じ原稿の 2 回の記録で、変わった設定と変わらなかった設定を比べます。考える過程も出力の枠を使うので、表示の文字数だけでは、枠を使い切ったか分かりません。表示に渡す状態は API が返した停止理由から決めます。

## ヒント2 手がかりのコード

```js
const budgets = { medium: regularBudget, high: carefulBudget };
const maxTokens = budgets[job.effort];
```

受信側では、本文をつなぐ処理を使えます。完成かどうかを組み立てる箇所で、`response.stop_reason` を読みます。
