---
sourceRefs: [SRC-typescriptbook-statements-for-of, SRC-mdn-js-array-push, SRC-mdn-js-return-20261119]
id: 3-2-3
title: 外側の要素ごとに中を走査する
takeaway: "部屋を一つ選ぶたびに、その部屋の棚を内側のループで一つずつ一覧へ足します。"
introduces: [二重ループ]
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 3-2-3 外側の要素ごとに中を走査する

<!-- ノート: 町の図書室で、部屋ごとに分かれた棚札を一つの一覧に集めます。 -->

---

# 棚札は部屋ごとに保管されている

絵本の部屋と資料の部屋に、それぞれ棚札があります。
職員が照合できるよう、部屋の順に 1 枚の一覧へまとめます。

<!-- ノート: 外側の配列の 1 要素が 1 部屋分です。その要素の中に棚札の配列があります。 -->

---

# 覚えること

部屋を一つ選ぶたびに、その部屋の棚を内側のループで一つずつ一覧へ足します。

<!-- ノート: ループの本体にもう一つループを書く形を二重ループと呼びます。 -->

---

# 部屋を選び、その中の棚札を追加する

```ts
function listRoomTags(rooms: readonly number[][]): number[] {
  const tags: number[] = [];
  for (const room of rooms) {
    // いま選んだ部屋の棚札を読む
    for (const tag of room) {
      tags.push(tag);
    }
  }
  return tags;
}
const rooms = [[4, 7], [], [9]];
console.log(listRoomTags(rooms)); // => [4, 7, 9]
```

<!-- ノート: 外側の for-of は部屋を一つずつ選びます。内側の for-of が今の部屋の棚札を読み終わると、外側が次の部屋へ進みます。 -->

---

# 棚のない部屋を通る

| 外側が選んだ部屋 | 内側で追加する棚札 |
| --- | --- |
| 1 室目 | 4、7 |
| 2 室目 | なし |
| 3 室目 | 9 |

参考資料は[サバイバルTypeScript: for文と for-of文 (for-of)](https://typescriptbook.jp/reference/statements/for-of)、[Array.prototype.push()](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/Array/push)です。説明とコード例は教材用に作成しています。

<!-- ノート: 2 室目の配列は空なので、内側の本体を実行しません。一覧を作る配列は外側のループより前に用意するため、3 室目でも同じ一覧に追加します。 -->

---

<!-- _class: summary -->
# まとめ

部屋を一つ選ぶたびに、その部屋の棚を内側のループで一つずつ一覧へ足します。

<!-- ノート: 外側で一つの配列を選び、その中の要素を内側で読みます。 -->
