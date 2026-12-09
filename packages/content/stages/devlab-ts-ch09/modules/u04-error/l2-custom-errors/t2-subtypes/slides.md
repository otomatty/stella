---
id: 4-2-2
title: 親子のエラーから案内を選ぶ
takeaway: "子のエラーは親にも当たるので、子を先に判定し、親の追加項目で案内を選びます。"
introduces: []
requires: [独自エラー]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-classes-extends-20261209, SRC-mdn-js-error-20261209, SRC-mdn-js-instanceof-20261204, SRC-typescriptbook-object-oriented-class-instanceof-operator, SRC-typescriptbook-statements-exception]
---

<!-- _class: lead -->
# 4-2-2 親子のエラーから案内を選ぶ

<!-- ノート: 部屋が使えないときは専用の案内にし、ほかの受付の失敗は番号で知らせたい。 -->

---

# 専用の案内と番号の案内

部屋が使えないときは専用の案内にし、ほかの受付の失敗は番号で知らせたい。

<!-- ノート: 同じ系統のエラーをひとまとめに扱いつつ、特定の種類をどう分ければよいでしょうか。 -->

---

# 覚えること

子のエラーは親にも当たるので、子を先に判定し、親の追加項目で案内を選びます。

<!-- ノート: 子のエラーは親にも当たるので、子を先に判定し、親の追加項目で案内を選びます。 -->

---

# 親と子のクラス

```ts
class BookingCodeError extends Error {
  readonly code: string;
  constructor(code: string, detail: string) {
    super(detail);
    this.code = code;
  }
}
class RoomUnavailable extends BookingCodeError {
  constructor(room: string) {
    super("ROOM_UNAVAILABLE", `${room} は使えません`);
  }
}
```

`RoomUnavailable` は `BookingCodeError` の子で、受付番号 `code` を引き継ぎます。

<!-- ノート: 子は親の項目を引き継ぎます。 -->

---

# 子を先に判定する

```ts
function noticeFor(failure: unknown): string {
  if (failure instanceof RoomUnavailable) return "この部屋は使えません";
  if (failure instanceof BookingCodeError) return `受付番号 ${failure.code}`;
  return "確認してください";
}
console.log(noticeFor(new RoomUnavailable("A1"))); // この部屋は使えません
console.log(noticeFor(new BookingCodeError("E2", "x"))); // 受付番号 E2
```

子は親にも当たるので、子の判定を先に置き、残りの親では `code` を案内に使います。

<!-- ノート: 子を先に判定します。 -->

---

<!-- _class: summary -->
# まとめ

子のエラーは親にも当たるので、子を先に判定し、親の追加項目で案内を選びます。

<!-- ノート: 子のエラーは親にも当たるので、子を先に判定し、親の追加項目で案内を選びます。 -->
