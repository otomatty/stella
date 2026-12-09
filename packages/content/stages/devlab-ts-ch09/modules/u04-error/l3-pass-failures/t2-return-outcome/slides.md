---
id: 4-3-2
title: 失敗時の結果を呼び出し側に返す
takeaway: "失敗を代わりの値や、成功と失敗の札として返し、理由は Error にそろえます。"
introduces: []
requires: [原因の連鎖]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-typescriptbook-statements-exception, SRC-mdn-js-try-catch-20261204, SRC-mdn-js-return-20261209, SRC-typescriptbook-statements-unknown, SRC-mdn-js-string-function, SRC-mdn-js-instanceof-20261204, SRC-mdn-js-error-cause-20261204]
---

<!-- _class: lead -->
# 4-3-2 失敗時の結果を呼び出し側に返す

<!-- ノート: 定員が読めないとき、予備の扱いで続ける画面と、失敗を表示する画面を作りたい。 -->

---

# 読めない定員の扱い

定員が読めないとき、予備の扱いで続ける画面と、失敗を表示する画面を作りたい。

<!-- ノート: 同じ読み取りで、失敗をどういう結果として渡せばよいでしょうか。 -->

---

# 覚えること

失敗を代わりの値や、成功と失敗の札として返し、理由は Error にそろえます。

<!-- ノート: 失敗を代わりの値や、成功と失敗の札として返し、理由は Error にそろえます。 -->

---

# 代わりの数で続ける

```ts
function readCapacity(room: string): number {
  if (room !== "A1") throw new RangeError(`${room} は未登録です`);
  return 6;
}
function capacityOrZero(room: string): number {
  try {
    return readCapacity(room);
  } catch {
    return 0;
  }
}
console.log(capacityOrZero("Z9")); // 0
```

`catch` で `0` を返すと続けられますが、`0` が定員か失敗かは分かりません。

<!-- ノート: 代わりの数を使います。 -->

---

# 成功と失敗の札

```ts
type Slip = { ok: true; value: number } | { ok: false; error: Error };
function tryRead(read: () => number): Slip {
  try {
    return { ok: true, value: read() };
  } catch (failure) {
    const error =
      failure instanceof Error ? failure : new Error(String(failure));
    return { ok: false, error };
  }
}
const slip = tryRead(() => { throw "回線切れ"; });
if (!slip.ok) console.log(slip.error.message); // 回線切れ
```

`ok` で成功と失敗を分け、失敗の理由は `Error` にそろえます。

<!-- ノート: 札で返します。 -->

---

<!-- _class: summary -->
# まとめ

失敗を代わりの値や、成功と失敗の札として返し、理由は Error にそろえます。

<!-- ノート: 失敗を代わりの値や、成功と失敗の札として返し、理由は Error にそろえます。 -->
