---
id: 4-2-1
title: 受付に必要な情報を持つエラーを作る
takeaway: "Error を継承したクラスに、super で案内文を渡し、欄の名前などの情報を足します。"
introduces: [独自エラー]
requires: []
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-classes-extends-20261209, SRC-mdn-js-super-20261209, SRC-mdn-js-error-20261209, SRC-mdn-js-error-message-20261204, SRC-mdn-js-error-name-20261204, SRC-typescriptbook-object-oriented-class-class-inheritance, SRC-typescriptbook-statements-exception]
---

<!-- _class: lead -->
# 4-2-1 受付に必要な情報を持つエラーを作る

<!-- ノート: 予約票のどの欄で失敗したかを、案内文と一緒に伝えたい。 -->

---

# どの欄で失敗したか

予約票のどの欄で失敗したかを、案内文と一緒に伝えたい。

<!-- ノート: 理由の文に加えて、入力欄の情報を運ぶにはどう書けばよいでしょうか。 -->

---

# 覚えること

Error を継承したクラスに、super で案内文を渡し、欄の名前などの情報を足します。

<!-- ノート: Error を継承したクラスに、super で案内文を渡し、欄の名前などの情報を足します。 -->

---

# Error を継承して message を渡す

```ts
class BookingFieldError extends Error {
  constructor(detail: string) {
    super(detail);
  }
}
const empty = new BookingFieldError("部屋番号が空です");
console.log(empty.message); // 部屋番号が空です
```

`super(detail)` で渡した文を、親の `Error` が `message` に持ちます。

<!-- ノート: 親が message を持ちます。 -->

---

# 欄の名前と name を足す

```ts
class BookingFieldError extends Error {
  readonly field: string;
  constructor(field: string, detail: string) {
    super(detail);
    this.name = "BookingFieldError";
    this.field = field;
  }
}
const empty = new BookingFieldError("roomCode", "部屋番号が空です");
console.log(empty.field, empty.message, empty.name);
```

`readonly field` に欄の名前を持たせ、`name` にクラスの名前を設定します。

<!-- ノート: 子が field と name を足します。 -->

---

<!-- _class: summary -->
# まとめ

Error を継承したクラスに、super で案内文を渡し、欄の名前などの情報を足します。

<!-- ノート: Error を継承したクラスに、super で案内文を渡し、欄の名前などの情報を足します。 -->
