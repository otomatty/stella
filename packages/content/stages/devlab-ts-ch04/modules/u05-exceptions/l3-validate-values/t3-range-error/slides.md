---
sourceRefs: [SRC-typescriptbook-builtin-api-error, SRC-typescriptbook-statements-exception, SRC-typescriptlang-handbook-narrowing-20261130, SRC-mdn-js-comparison-20261119, SRC-mdn-js-logical-or-20261119, SRC-mdn-js-rangeerror-20261204, SRC-mdn-js-return-20261119, SRC-typescriptbook-functions-void-type, SRC-mdn-js-try-catch-20261204, SRC-typescriptlang-tsconfig-use-unknown-in-catch-variables-20261204, SRC-mdn-js-error-message-20261204, SRC-mdn-js-rangeerror-constructor-20261204]
id: 5-3-3
title: 範囲外を例外の種類で伝える
takeaway: "閲覧席の番号が許された範囲から外れたら RangeError を投げます。"
introduces: [RangeError]
requires: [try・catch, void, instanceof・Error.message, unknown]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 5-3-3 範囲外を例外の種類で伝える

<!-- ノート: 閲覧室に無い座席番号を、例外の種類で見分けます。 -->

---

# 閲覧席には 1 から 6 までの番号がある

受付では整数の座席番号を受け取ります。
存在しない席を指定された場合は、番号の選び直しを案内します。

<!-- ノート: 1 番と 6 番は使えます。0 番と 7 番は席の番号の範囲から外れています。 -->

---

# 覚えること

閲覧席の番号が許された範囲から外れたら RangeError を投げます。

<!-- ノート: RangeError は Error の一種です。範囲外を見つけた行で、new RangeError に理由を渡して投げます。 -->

---

# 下限より小さいか上限より大きいかを調べる

```ts
function checkDesk(desk: number): void {
  if (desk < 1 || desk > 6) {
    throw new RangeError("席は1〜6");
  }
}
checkDesk(6); // 上限の席は使える
console.log("受付へ"); // => 受付へ
```

<!-- ノート: どちらかの比較が成り立つと例外を投げます。1 と 6 はどちらの比較にも当てはまらず、受付に進みます。 -->

---

# 捕まえた値を instanceof で見分ける

```ts
function checkDesk(desk: number): void {
  if (desk < 1 || desk > 6) {
    throw new RangeError("席は1〜6");
  }
}
try {
  checkDesk(7);
} catch (error) {
  // 課題の strict 設定では error は unknown
  if (error instanceof RangeError) {
    console.log(error.message); // => 席は1〜6
  }
}
```

参考資料は[サバイバルTypeScript: Error](https://typescriptbook.jp/reference/builtin-api/error)、[例外処理](https://typescriptbook.jp/reference/statements/exception)、[TypeScript Handbook: Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#instanceof-narrowing)です。説明とコード例は教材用に作成しています。

<!-- ノート: 7 は上限を超えます。catch の中では instanceof RangeError が true になり、その内側でメッセージを読めます。普通の Error を同じ式で調べると false です。 -->

---

<!-- _class: summary -->
# まとめ

閲覧席の番号が許された範囲から外れたら RangeError を投げます。

<!-- ノート: 閲覧席の番号が許された範囲から外れたら RangeError を投げます。 -->
