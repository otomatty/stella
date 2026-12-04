---
sourceRefs: [SRC-typescriptbook-builtin-api-error, SRC-typescriptlang-handbook-narrowing-20261130, SRC-typescriptbook-statements-exception, SRC-mdn-js-string-function, SRC-mdn-js-error-message-20261204, SRC-typescriptbook-statements-unknown, SRC-mdn-js-error-name-20261204, SRC-mdn-js-try-catch-20261204, SRC-typescriptlang-tsconfig-use-unknown-in-catch-variables-20261204]
id: 5-2-5
title: Error と確かめて理由を読む
takeaway: "貸出端末の通知は instanceof Error で確かめ、Error と分かった側で message を読みます。"
introduces: [instanceof・Error.message]
requires: [unknown, try・catch]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 5-2-5 Error と確かめて理由を読む

<!-- ノート: 町の図書室で、貸出端末に届く通知から理由を読みます。 -->

---

# 端末には失敗理由や作業の通知が届く

貸出端末には、理由を持つ `Error` と、作業を知らせる短い文字列が届きます。
理由がある場合は、係員が読めるように表示します。

<!-- ノート: 受け取る通知の型は一つに決まっていません。先に Error と確認すると理由を読めます。 -->

---

# 覚えること

貸出端末の通知は instanceof Error で確かめ、Error と分かった側で message を読みます。

`value instanceof Error` は、この例では値が `Error` の仲間かを調べます。
`message` は、`Error` に入っている説明の文字列です。

<!-- ノート: instanceof で Error だと確かめた側では、TypeScript も値を Error として扱うので、message を読めます。 -->

---

# 貸出端末の通知を文字列にする

```ts
function terminalText(notice: unknown): string {
  if (notice instanceof Error) {
    return notice.message; // Error と確かめた側で理由を読む
  }
  return String(notice);
}
const jam = new Error("札詰まり");
console.log(terminalText(jam)); // => 札詰まり
console.log(terminalText("点検中")); // => 点検中
```

<!-- ノート: jam は Error なので、作るときに渡した札詰まりを message から読みます。文字列の点検中は String で文字列として受け取ります。 -->

---

# 例外を受け取った場合にも同じ確認を使う

この課題環境は `strict` が有効なので、`catch (error)` の `error` は `unknown` 型です。

| 確認した結果 | 通知の扱い |
| --- | --- |
| `instanceof Error` が `true` | `message` を読む |
| `instanceof Error` が `false` | この例では `String` で表示用の文字列にする |

参考資料は[サバイバルTypeScript: Error (error)](https://typescriptbook.jp/reference/builtin-api/error)、[TypeScript Handbook: Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)、[サバイバルTypeScript: 例外処理 (exception)](https://typescriptbook.jp/reference/statements/exception)、[String() コンストラクター](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/String/String)です。説明とコード例は教材用に作成しています。

<!-- ノート: catch で受け取る場合も、どんな値が来るか型では分かりません。Error のプロパティを読む前に同じ条件で確かめられます。 -->

---

<!-- _class: summary -->
# まとめ

貸出端末の通知は instanceof Error で確かめ、Error と分かった側で message を読みます。

<!-- ノート: 貸出端末の通知は instanceof Error で確かめ、Error と分かった側で message を読みます。 -->
