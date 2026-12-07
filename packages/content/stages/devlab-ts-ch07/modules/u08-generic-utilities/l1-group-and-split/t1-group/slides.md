---
sourceRefs: [SRC-typescriptbook-generics, SRC-typescriptbook-generics-type-variables, SRC-typescriptbook-type-reuse-utility-types-record, SRC-typescriptbook-values-types-variables-array-readonly-array, SRC-typescriptbook-functions-callback-functions]
id: 8-1-1
title: キーごとにまとめる
takeaway: "見出しを返す関数を受け取り、Record<string, T[]> で見出しごとの配列にまとめられます。"
introduces: []
requires: [型変数, 型引数]
header: "開発ラボG 課題 第1部"
---

<!-- _class: lead -->
# 8-1-1 キーごとにまとめる

<!-- ノート: 町の図書室では、返却された本をジャンルごとの棚に仕分けます。 -->

---

# 返却カートの本を仕分ける

返却カートに、絵本と小説が混ざった本が 3 冊あります。
ジャンルごとの棚にまとめたい場面です。

<!-- ノート: 仕分け棚には、ジャンルの見出しが付いた段があります。見出しごとに本の束を持つ形を、型で書けるかどうかが、この動画の問いです。 -->

---

# 覚えること

見出しを返す関数を受け取り、Record<string, T[]> で見出しごとの配列にまとめられます。

型変数 T は要素の型、string は見出しの型です。

<!-- ノート: Record<Keys, Type> は、キーが Keys で、値が Type のオブジェクトの型です。値の Type に T[] を書くと、見出しごとに要素の配列を持てます。 -->

---

# 見出しごとに足していく

```ts
function shelveBy<T>(
  items: readonly T[],
  keyFn: (item: T) => string,
): Record<string, T[]> {
  const shelves: Record<string, T[]> = {};
  for (const item of items) {
    const key = keyFn(item);
    shelves[key] = [...(shelves[key] ?? []), item];
  }
  return shelves;
}
```

<!-- ノート: keyFn が返す文字列が、棚の見出しです。見出しの段にまだ本が無ければ、空の配列から始めて item を足します。 -->

---

# Book を渡すと Book[] の束になる

```ts
type Book = { title: string; genre: string };
const books: Book[] = [
  { title: "星の庭", genre: "picture" },
  { title: "月の道", genre: "novel" },
  { title: "雲のパン", genre: "picture" },
];
const racks = shelveBy(books, (b) => b.genre);
// racks: Record<string, Book[]>
```

| 見出し | 入る本 |
| --- | --- |
| `picture` | 星の庭、雲のパン |
| `novel` | 月の道 |

参考資料は[サバイバルTypeScript「型変数（ジェネリクス）」](https://typescriptbook.jp/reference/generics)、[同「型変数」](https://typescriptbook.jp/reference/generics/type-variables)、[同「Record<Keys, Type>」](https://typescriptbook.jp/reference/type-reuse/utility-types/record)です。説明とコード例は教材用に作成しています。

<!-- ノート: 本の配列を渡すと T は Book になり、戻り値は Record<string, Book[]> になります。 -->

---

<!-- _class: summary -->
# まとめ

見出しを返す関数を受け取り、Record<string, T[]> で見出しごとの配列にまとめられます。

<!-- ノート: 見出しを返す関数を受け取り、見出しごとの配列にまとめます。 -->
