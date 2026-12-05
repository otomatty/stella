---
sourceRefs: [SRC-typescriptbook-functions-callback-functions, SRC-typescriptbook-functions-function-type-declaration, SRC-mdn-js-closures-20261205, SRC-typescriptbook-values-types-variables-string, SRC-mdn-api-console-log-20261205, SRC-mdn-js-function-bind-20261205]
id: 8-3-4
title: 最初の引数の値を先に固定する
takeaway: "最初の引数を固定した関数を返すと、残りの引数だけで元の処理を呼べます。"
introduces: [部分適用]
requires: [クロージャ]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 8-3-4 最初の引数の値を先に固定する

<!-- ノート: 町の図書室で、部屋と棚番号を組み合わせて表示を作ります。 -->

---

# 東の部屋で棚番号だけを入力する

表示を作る処理は、部屋と棚番号を受け取ります。
東の部屋の端末では、棚番号だけを入力できるようにします。

<!-- ノート: 表示を組み立てる共通の処理を持ち、端末ごとに部屋を決めて使います。 -->

---

# 覚えること

最初の引数を固定した関数を返すと、残りの引数だけで元の処理を呼べます。

引数の一部を先に決め、残りを受け取る関数を作ることを、部分適用と呼びます。

<!-- ノート: ここでは、元の関数と最初の引数を外側で受け取ります。返す関数の中で、固定した値とあとから受け取った値をそろえて渡します。 -->

---

# 表示の処理に東の部屋を固定する

```ts
type ShelfLabel = (roomCode: string, shelfNo: number) => string;
function bindRoom(label: ShelfLabel, room: string): (no: number) => string {
  return (no) => label(room, no); // 二つの値がそろってから呼ぶ
}
function labelFor(roomCode: string, shelfNo: number): string {
  return `${roomCode}棚${shelfNo}`;
}
const east = bindRoom(labelFor, "東");
console.log(east(3)); // => 東棚3
console.log(east(8)); // => 東棚8
```

<!-- ノート: ShelfLabel は部屋と棚番号を受け取る関数の型です。bindRoom は labelFor と東を覚えます。east を呼ぶと、覚えた東に番号を合わせて labelFor を呼びます。 -->

---

# 関数を渡す時点と呼ぶ時点を分ける

| 呼び出し | `labelFor` の呼び出し | 戻り値 |
| --- | --- | --- |
| `bindRoom(labelFor, "東")` | ここでは呼ばない | 番号を受け取る関数 |
| `east(3)` | `labelFor("東", 3)` | 東棚3 |
| `east(8)` | `labelFor("東", 8)` | 東棚8 |

参考資料は[サバイバルTypeScript「コールバック関数」](https://typescriptbook.jp/reference/functions/callback-functions)、[サバイバルTypeScript「関数の型宣言」](https://typescriptbook.jp/reference/functions/function-type-declaration)、[MDN「Closures」](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures)です。説明とコード例は教材用に作成しています。

<!-- ノート: bindRoom には labelFor の名前をそのまま渡します。かっこを付けて呼び出すのは、番号が届いたときです。 -->

---

<!-- _class: summary -->
# まとめ

最初の引数を固定した関数を返すと、残りの引数だけで元の処理を呼べます。

<!-- ノート: 最初の引数を固定した関数を返すと、残りの引数だけで元の処理を呼べます。 -->
