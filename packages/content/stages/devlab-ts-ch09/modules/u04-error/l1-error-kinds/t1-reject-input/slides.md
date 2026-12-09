---
id: 4-1-1
title: 入力の失敗に合う例外を投げる
takeaway: "数でない値は TypeError、範囲外の数は RangeError で投げて、失敗の種類を伝えます。"
introduces: [TypeError]
requires: []
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-typescriptbook-statements-exception, SRC-mdn-js-throw-20261201, SRC-typescriptbook-statements-never, SRC-mdn-js-typeerror-20261209, SRC-mdn-js-rangeerror-20261204, SRC-mdn-js-error-name-20261204]
---

<!-- _class: lead -->
# 4-1-1 入力の失敗に合う例外を投げる

<!-- ノート: 予約時間を受け付けるとき、数でない値と範囲外の数を区別して伝えたい。 -->

---

# 受け付けない時間

予約時間を受け付けるとき、数でない値と、予約できる時間の範囲外を区別して伝えたい。

<!-- ノート: 受付を止める理由に合う種類を選ぶには、どう書けばよいでしょうか。 -->

---

# 覚えること

数でない値は TypeError、範囲外の数は RangeError で投げて、失敗の種類を伝えます。

<!-- ノート: 数でない値は TypeError、範囲外の数は RangeError で投げて、失敗の種類を伝えます。 -->

---

# 必ず止める関数

```ts
function stopBooking(reason: string): never {
  throw new Error(reason);
}
```

`throw` で必ず中断する関数の戻り値は `never` です。ただし `Error` だけでは失敗の種類が伝わりません。

<!-- ノート: どの値も返さないので、戻り値の型は never です。 -->

---

# 値の種類と範囲を分ける

```ts
function acceptMinutes(minutes: unknown): number {
  if (typeof minutes !== "number") {
    throw new TypeError("分数は数で指定します");
  }
  if (minutes < 30 || minutes > 120) {
    throw new RangeError("30〜120分で指定します");
  }
  return minutes;
}

acceptMinutes(60); // 60
// acceptMinutes("60") は TypeError
// acceptMinutes(150) は RangeError
```

数でない値は `TypeError`、予約できる範囲の外の数は `RangeError` を投げます。`60` はそのまま返ります。

<!-- ノート: 種類を選び分けると、受付を止めた理由が伝わります。 -->

---

<!-- _class: summary -->
# まとめ

数でない値は TypeError、範囲外の数は RangeError で投げて、失敗の種類を伝えます。

<!-- ノート: 数でない値は TypeError、範囲外の数は RangeError で投げて、失敗の種類を伝えます。 -->
