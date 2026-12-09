---
id: 4-4-1
title: 受付の終わりを必ず記録する
takeaway: "finally に終了処理を書くと、結果や例外を渡す前に必ず動きます。"
introduces: []
requires: [原因の連鎖]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-try-catch-20261204, SRC-typescriptbook-statements-exception, SRC-mdn-js-return-20261209, SRC-mdn-js-array-push]
---

<!-- _class: lead -->
# 4-4-1 受付の終わりを必ず記録する

<!-- ノート: 定員の取得が成功しても失敗しても、確認が終わったことを記録したい。 -->

---

# 確認の終わりの記録

定員の取得が成功しても失敗しても、確認が終わったことを記録したい。

<!-- ノート: 結果を呼び出し元に渡す前に、同じ終了処理をするにはどう書けばよいでしょうか。 -->

---

# 覚えること

finally に終了処理を書くと、結果や例外を渡す前に必ず動きます。

<!-- ノート: finally に終了処理を書くと、結果や例外を渡す前に必ず動きます。 -->

---

# finally に終了を書く

```ts
function readCapacity(room: string): number {
  if (room !== "A1") throw new RangeError(`${room} は未登録です`);
  return 6;
}
const bookingLog: string[] = [];
function checkedCapacity(room: string): number {
  try {
    return readCapacity(room);
  } finally {
    bookingLog.push("受付終了");
  }
}
console.log(checkedCapacity("A1")); // 6
```

`try` で定員を返し、`finally` で終了を記録します。成功なら 6 が返ります。

<!-- ノート: finally に書きます。 -->

---

# 失敗のときも動く

```ts
try {
  checkedCapacity("Z9");
} catch (failure) {
  console.log(failure instanceof RangeError); // true
}
console.log(bookingLog.length); // 2
```

例外のときも `finally` が動き、同じ例外が外へ届きます。

<!-- ノート: どちらでも記録します。 -->

---

<!-- _class: summary -->
# まとめ

finally に終了処理を書くと、結果や例外を渡す前に必ず動きます。

<!-- ノート: finally に終了処理を書くと、結果や例外を渡す前に必ず動きます。 -->
