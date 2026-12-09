---
id: 4-3-1
title: エラーに残した原因をたどる
takeaway: "cause でつないだ失敗を、unknown のまま 1 段ずつたどり、元の理由まで戻ります。"
introduces: [原因の連鎖]
requires: [独自エラー]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-error-cause-20261204, SRC-mdn-js-error-constructor-20261205, SRC-typescriptbook-statements-unknown, SRC-mdn-js-instanceof-20261204]
---

<!-- _class: lead -->
# 4-3-1 エラーに残した原因をたどる

<!-- ノート: 画面では短く案内し、問い合わせのときには最初の失敗を知りたい。 -->

---

# 短い案内と最初の失敗

画面では短く案内し、問い合わせのときには最初の失敗を知りたい。

<!-- ノート: 理由を付けて伝え直したとき、どうすれば元まで戻れるでしょうか。 -->

---

# 覚えること

cause でつないだ失敗を、unknown のまま 1 段ずつたどり、元の理由まで戻ります。

<!-- ノート: cause でつないだ失敗を、unknown のまま 1 段ずつたどり、元の理由まで戻ります。 -->

---

# cause で原因をつなぐ

```ts
const record = "設備記録が空です";
const middle = new Error("設備を確認できません", { cause: record });
const outer = new Error("予約できません", { cause: middle });
```

`new Error(案内, { cause })` で、元の失敗を持たせます。

<!-- ノート: 原因をつなぎます。 -->

---

# unknown のままたどる

```ts
let current: unknown = outer;
while (current instanceof Error &&
    current.cause !== undefined) {
  current = current.cause;
}
console.log(current); // 設備記録が空です
```

`Error` で `cause` があるあいだ進み、`Error` でない値や `cause` が無い失敗で止まります。

<!-- ノート: 1 段ずつたどります。 -->

---

<!-- _class: summary -->
# まとめ

cause でつないだ失敗を、unknown のまま 1 段ずつたどり、元の理由まで戻ります。

<!-- ノート: cause でつないだ失敗を、unknown のまま 1 段ずつたどり、元の理由まで戻ります。 -->
