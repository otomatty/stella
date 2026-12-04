---
sourceRefs: [SRC-typescriptbook-builtin-api-error, SRC-mdn-api-url-constructor-20261204, SRC-typescriptlang-handbook-narrowing-20261130, SRC-typescriptbook-statements-exception, SRC-mdn-js-error-name-20261204, SRC-mdn-js-try-catch-20261204, SRC-mdn-js-error-message-20261204, SRC-mdn-js-return-20261119]
id: 5-2-6
title: エラーの種類の名前を読む
takeaway: "返却処理で受け取った値が Error なら、name から種類の名前を読んで記録します。"
introduces: [Error.name]
requires: [try・catch, instanceof・Error.message, URL]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 5-2-6 エラーの種類の名前を読む

<!-- ノート: 町の図書室で、返却処理の失敗を種類ごとに点検できるようにします。 -->

---

# 返却処理の記録に失敗の種類を残す

返却端末は処理の一部で控えのリンクを読みます。
リンクが読めなかった場合は、点検のために失敗の種類を記録します。

<!-- ノート: 失敗した一件の詳しい文面と、種類を分けて記録するための名前があります。 -->

---

# 覚えること

返却処理で受け取った値が Error なら、name から種類の名前を読んで記録します。

`Error` の `name` は、エラーの種類を表す名前です。
この例では、リンクを読めなかったときの `TypeError` を記録します。

<!-- ノート: message は理由を説明する文字列です。種類を記録したいこの処理では name を読みます。 -->

---

# catch で受け取った Error の名前を記録する

```ts
function returnLog(text: string): string {
  try {
    new URL(text);
    return "受付済み";
  } catch (problem) {
    if (problem instanceof Error) {
      return problem.name; // 種類の名前を記録用に返す
    }
    return "種類不明";
  }
}
const receipt = "https://books.test/receipt";
console.log(returnLog(receipt)); // => 受付済み
console.log(returnLog("/receipt")); // => TypeError
```

<!-- ノート: 基準 URL を渡さずに /receipt を読むと TypeError が出ます。catch で Error と確認してから name を読むと、TypeError という名前が得られます。 -->

---

# 成功と失敗で返す記録が変わる

| 呼び出し | 起きたこと | 記録用の戻り値 |
| --- | --- | --- |
| `returnLog(receipt)` | URL を読み取れた | 受付済み |
| `returnLog("/receipt")` | `TypeError` が出た | TypeError |

参考資料は[サバイバルTypeScript: Error (error)](https://typescriptbook.jp/reference/builtin-api/error)、[URL: URL() constructor](https://developer.mozilla.org/en-US/docs/Web/API/URL/URL)、[TypeScript Handbook: Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)、[サバイバルTypeScript: 例外処理 (exception)](https://typescriptbook.jp/reference/statements/exception)です。説明とコード例は教材用に作成しています。

<!-- ノート: 絶対 URL は読み取れるので受付済みを返します。Error と確認できない値を受け取った場合には、種類不明を使う形にしています。 -->

---

<!-- _class: summary -->
# まとめ

返却処理で受け取った値が Error なら、name から種類の名前を読んで記録します。

<!-- ノート: 返却処理で受け取った値が Error なら、name から種類の名前を読んで記録します。 -->
