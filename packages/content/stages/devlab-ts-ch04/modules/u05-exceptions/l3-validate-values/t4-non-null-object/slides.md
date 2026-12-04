---
sourceRefs: [SRC-typescriptbook-statements-unknown, SRC-typescriptlang-handbook-narrowing-20261130, SRC-mdn-js-logical-and-20261119, SRC-mdn-js-return-20261119, SRC-mdn-js-typeof, SRC-mdn-js-object-keys-20261203]
id: 5-3-4
title: null を除いてオブジェクトに絞る
takeaway: "蔵書情報をオブジェクトとして扱う前に、typeof の結果と null でないことを両方確かめます。"
introduces: []
requires: [unknown]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 5-3-4 null を除いてオブジェクトに絞る

<!-- ノート: 外部から届いた蔵書情報を、まずオブジェクトに絞ります。 -->

---

# 蔵書の情報が空で届く場合がある

連携先から蔵書の情報を受け取ります。
情報がないときは `null`、別の形式なら文字列が届くこともあります。

<!-- ノート: 入力全体を unknown として受け、プロパティを調べられる値かを確認します。 -->

---

# 覚えること

蔵書情報をオブジェクトとして扱う前に、typeof の結果と null でないことを両方確かめます。

<!-- ノート: typeof null の結果も文字列の object です。typeof の比較に続けて、値が null と異なることを確かめます。 -->

---

# 二つの条件がそろったときにキーを調べる

```ts
function entryStatus(entry: unknown): string {
  if (typeof entry === "object" && entry !== null) {
    console.log(Object.keys(entry)); // => ["shelf"]
    return "確認へ";
  }
  return "情報なし";
}
const book = { shelf: "東2" };
console.log(entryStatus(book)); // => 確認へ
```

<!-- ノート: この蔵書情報には shelf というキーが一つあります。条件が成り立った側では、TypeScript が entry を object として扱います。 -->

---

# typeof の比較だけなら null も通る

```ts
function entryStatus(entry: unknown): string {
  if (typeof entry === "object" && entry !== null) {
    console.log(Object.keys(entry));
    return "確認へ";
  }
  return "情報なし";
}
console.log(typeof null); // => object
console.log(entryStatus(null)); // => 情報なし
console.log(entryStatus("東2")); // => 情報なし
```
この条件を満たす値には、配列も含まれます。

参考資料は[サバイバルTypeScript: unknown型](https://typescriptbook.jp/reference/statements/unknown)、[TypeScript Handbook: Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#typeof-type-guards)です。説明とコード例は教材用に作成しています。

<!-- ノート: null は後ろの比較で除かれ、文字列は最初の比較で除かれます。ここで調べているのは、プロパティを調べられる値かどうかです。 -->

---

<!-- _class: summary -->
# まとめ

蔵書情報をオブジェクトとして扱う前に、typeof の結果と null でないことを両方確かめます。

<!-- ノート: 蔵書情報をオブジェクトとして扱う前に、typeof の結果と null でないことを両方確かめます。 -->
