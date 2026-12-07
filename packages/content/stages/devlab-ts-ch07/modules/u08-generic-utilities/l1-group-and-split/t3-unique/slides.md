---
sourceRefs: [SRC-typescriptbook-generics-type-variables, SRC-mdn-js-array-includes-20261204, SRC-mdn-js-array-push, SRC-mdn-js-logical-not-20261119, SRC-typescriptbook-statements-for-of, SRC-typescriptbook-functions-callback-functions]
id: 8-1-3
title: 見たキーを覚えて重複を除く
takeaway: "見た著者を配列 seen に覚えると、同じ著者の本は最初の 1 冊だけ残せます。"
introduces: []
requires: []
header: "開発ラボG 課題 第1部"
---

<!-- _class: lead -->
# 8-1-3 見たキーを覚えて重複を除く

<!-- ノート: 町の図書室の棚に、同じ著者の本が並んでいます。 -->

---

# 著者ごとに最初の 1 冊だけ残す

| 題名 | 著者 |
| --- | --- |
| 星の庭 | 森田 |
| 月の船 | 森田 |
| 海の地図 | 岡本 |

森田の本は 2 冊あります。最初の 1 冊だけを一覧に残したい場面です。

<!-- ノート: 3 冊を 2 冊にします。残るのは、星の庭と海の地図です。 -->

---

# 覚えること

見た著者を配列 seen に覚えます。seen に無い著者の本だけを、結果の配列に足します。

<!-- ノート: seen は見た著者を入れる配列、結果は残す本を入れる配列です。どちらも空の配列から始めます。 -->

---

# seen に覚えながら本を残す

```ts
type Book = { title: string; author: string };
type Key = string | number;
function firstOfEach<T>(items: T[], keyFn: (item: T) => Key): T[] {
  const seen: Key[] = [];
  const result: T[] = [];
  for (const item of items) {
    const key = keyFn(item);
    if (!seen.includes(key)) {
      seen.push(key); // 見た著者を覚える
      result.push(item); // 最初の 1 冊だけ残す
    }
  }
  return result;
}
const books: Book[] = [
  { title: "星の庭", author: "森田" },
  { title: "月の船", author: "森田" },
  { title: "海の地図", author: "岡本" },
];
console.log(firstOfEach(books, (b) => b.author).length); // => 2
```

<!-- ノート: for-of で本を 1 冊ずつ取り出し、keyFn で著者を調べます。seen に無い著者のときだけ、seen と result に足します。 -->

---

# seen と結果の変わり方

| 本 | 著者 | seen に有る | seen | 結果 |
| --- | --- | --- | --- | --- |
| 星の庭 | 森田 | 無い | 森田 | 星の庭 |
| 月の船 | 森田 | 有る | 森田 | 星の庭 |
| 海の地図 | 岡本 | 無い | 森田、岡本 | 星の庭、海の地図 |

参考資料は[サバイバルTypeScript「型変数」](https://typescriptbook.jp/reference/generics/type-variables)、[MDN「Array.prototype.includes()」](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/includes)、[同「Array.prototype.push()」](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/Array/push)です。説明とコード例は教材用に作成しています。

<!-- ノート: 月の船は、森田が seen に有るので結果に足しません。T は Book になるので、結果は Book の配列です。 -->

---

<!-- _class: summary -->
# まとめ

見た著者を配列 seen に覚えると、同じ著者の本は最初の 1 冊だけ残せます。

<!-- ノート: 見た著者を配列 seen に覚えると、同じ著者の本は最初の 1 冊だけ残せます。 -->
