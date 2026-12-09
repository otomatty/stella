---
id: 4-2-3
title: 届いた理由を記録用の形にそろえる
takeaway: "unknown の失敗を instanceof Error で確かめ、name と message の記録にそろえます。"
introduces: []
requires: [独自エラー]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-typescriptbook-statements-unknown, SRC-mdn-js-instanceof-20261204, SRC-mdn-js-string-function, SRC-mdn-js-error-name-20261204, SRC-mdn-js-error-message-20261204, SRC-mdn-js-error-20261209]
---

<!-- _class: lead -->
# 4-2-3 届いた理由を記録用の形にそろえる

<!-- ノート: 受付で受け取った失敗を、同じ 2 欄の記録にして残したい。 -->

---

# 同じ 2 欄の記録

受付で受け取った失敗を、同じ 2 欄の記録にして残したい。

<!-- ノート: 届く値の種類が決まっていなくても、どうやって記録をそろえればよいでしょうか。 -->

---

# 覚えること

unknown の失敗を instanceof Error で確かめ、name と message の記録にそろえます。

<!-- ノート: unknown の失敗を instanceof Error で確かめ、name と message の記録にそろえます。 -->

---

# 2 つの欄にそろえる

```ts
function recordOf(failure: unknown): { name: string; message: string } {
  return failure instanceof Error
    ? { name: failure.name, message: failure.message }
    : { name: "Unknown", message: String(failure) };
}
```

`Error` なら `name` と `message` を使い、それ以外は `"Unknown"` と `String` の文字にします。

<!-- ノート: 2 つの欄にそろえます。 -->

---

# 独自エラーの記録

```ts
class RoomClosed extends Error {
  constructor() {
    super("会議室は閉まっています");
    this.name = "RoomClosed";
  }
}
const record = recordOf(new RoomClosed());
console.log(record.name); // RoomClosed
console.log(record.message); // 会議室は閉まっています
```

設定した `name` と `message` が、そのまま記録に残ります。

<!-- ノート: 独自エラーも同じ関数で扱えます。 -->

---

<!-- _class: summary -->
# まとめ

unknown の失敗を instanceof Error で確かめ、name と message の記録にそろえます。

<!-- ノート: unknown の失敗を instanceof Error で確かめ、name と message の記録にそろえます。 -->
