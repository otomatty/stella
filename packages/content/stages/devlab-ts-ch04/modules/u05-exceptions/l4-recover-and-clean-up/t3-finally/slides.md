---
sourceRefs: [SRC-typescriptbook-statements-exception, SRC-mdn-js-return-20261119, SRC-mdn-js-comparison-20261119, SRC-mdn-js-try-catch-20261204]
id: 5-4-3
title: どちらの経路でも後片付けする
takeaway: "貸出処理が成功しても失敗しても、finally で端末の使用中表示を解除します。"
introduces: [finally]
requires: [try・catch]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 5-4-3 どちらの経路でも後片付けする

<!-- ノート: 貸出処理から戻る前に、使用中の表示を解除します。 -->

---

# 次の人が端末を使えるようにする

貸出処理中は、端末に使用中と表示します。
処理が終わったら、貸し出せた場合も失敗した場合も表示を解除します。

<!-- ノート: この例では端末の通信結果を true と false で表します。false は貸出処理の失敗を再現します。 -->

---

# 覚えること

貸出処理が成功しても失敗しても、finally で端末の使用中表示を解除します。

<!-- ノート: finally は try と catch の後ろに書くブロックです。どちらが return したときも、呼び出し元へ戻る前に finally の処理が動きます。 -->

---

# 成功時は解除してから「貸出済」を返す

```ts
const terminal = { busy: false };
function borrow(online: boolean): string {
  terminal.busy = true;
  try {
    if (!online) {
      throw new Error("通信不可");
    }
    return "貸出済";
  } catch {
    return "再試行";
  } finally {
    terminal.busy = false; // 使用中の表示を解除
  }
}
```
`borrow(true)` で `"貸出済"` が返った時点で、`terminal.busy` は `false` です。

<!-- ノート: try の return が貸出済を選びます。そこで呼び出し元へ戻る前に、finally が端末の表示を解除します。 -->

---

# 失敗時も解除してから「再試行」を返す

| 呼び出し | 戻り値 | 戻った直後の `terminal.busy` |
| --- | --- | --- |
| `borrow(true)` | 貸出済 | `false` |
| `borrow(false)` | 再試行 | `false` |

返す値は `try` と `catch` で選び、`finally` には後片付けの行だけを書きます。

参考資料は[サバイバルTypeScript: 例外処理](https://typescriptbook.jp/reference/statements/exception#finallyブロック)、[MDN: return](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/return#description)です。説明とコード例は教材用に作成しています。

<!-- ノート: 通信不可の Error を受けた catch は再試行を選びます。その場合も finally が実行されてから関数が戻ります。 -->

---

<!-- _class: summary -->
# まとめ

貸出処理が成功しても失敗しても、finally で端末の使用中表示を解除します。

<!-- ノート: 貸出処理が成功しても失敗しても、finally で端末の使用中表示を解除します。 -->
