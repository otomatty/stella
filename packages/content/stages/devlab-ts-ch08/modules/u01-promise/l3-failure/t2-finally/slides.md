---
id: 1-3-2
title: 成功しても失敗しても最後に実行する
takeaway: "finally に後片付けを書き、その処理が正常に終われば元の結果が次へ渡ります。"
introduces: [finally]
requires: [Promise, Promise.resolve, Promise.reject, then, catch]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-promise-finally-20261209]
---

<!-- _class: lead -->
# 1-3-2 成功しても失敗しても最後に実行する

<!-- ノート: 貸出が成功しても失敗しても、最後に「処理おわり」を記録したい。 -->

---

# 処理おわりの記録

貸出が成功しても失敗しても、最後に「処理おわり」を記録したい。

<!-- ノート: 結果にかかわらず、最後に必ず動かす処理は、どう書けばよいでしょうか。 -->

---

# 覚えること

finally に後片付けを書き、その処理が正常に終われば元の結果が次へ渡ります。

<!-- ノート: finally に後片付けを書き、その処理が正常に終われば元の結果が次へ渡ります。 -->

---

# 成功しても失敗しても記録を残す

```ts
function recordLoan(slip: Promise<string>) {
  const log: string[] = [];
  return slip.finally(() => {
    log.push("貸出処理おわり");
    console.log(log.join(""));
  });
}
recordLoan(Promise.resolve("月の本")).then(console.log);

recordLoan(Promise.reject(new Error("貸出中です")))
  .catch((reason: unknown) => console.log(String(reason)));
```

成功では記録のあとに「月の本」が、失敗では記録のあとに「貸出中です」という理由が届きます。
後片付けの関数が例外を投げると、その例外が `finally` の返す Promise の失敗理由になります。

<!-- ノート: 貸出の結果にかかわらず、同じ関数が記録を残します。 -->

---

<!-- _class: summary -->
# まとめ

finally に後片付けを書き、その処理が正常に終われば元の結果が次へ渡ります。

<!-- ノート: finally に後片付けを書き、その処理が正常に終われば元の結果が次へ渡ります。 -->
