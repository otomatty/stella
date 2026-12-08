---
sourceRefs: [SRC-typescriptbook-type-reuse-utility-types-return-type, SRC-typescriptbook-type-reuse-typeof-type-operator, SRC-typescriptbook-values-types-variables-object-spread-syntax-for-object]
id: 1-2-2
title: 戻り値の型を取り出す
takeaway: "ReturnType<typeof 関数> と書くと、関数の戻り値の型を取り出せます。"
introduces: [ReturnType]
requires: []
header: "開発ラボG 課題 第1部"
---

<!-- _class: lead -->
# 1-2-2 戻り値の型を取り出す

<!-- ノート: 町の図書室の貸出票を作る関数から、貸出票の型を取り出します。 -->

---

# 貸出票の形を使い回したい

受付の机で本を貸し出すと、貸出票ができます。
票には、本の番号と返却日と更新の有無が書かれています。
この票と同じ形を、更新の窓口が受け取る票の形にも使いたいと思います。

<!-- ノート: 票を作る関数には、戻り値の型を書いていません。型を書き写さずに取り出したいところです。 -->

---

# 覚えること

`ReturnType<typeof 関数>` と書くと、関数の戻り値の型を取り出せます。

`ReturnType<T>` は、関数の型 `T` の戻り値を取得するユーティリティ型です。

<!-- ノート: typeof で関数の型を作り、ReturnType で戻り値の部分だけを取り出す、2 段の書き方です。 -->

---

# 戻り値の型に名前を付ける

```ts
function makeSlip(bookId: number, today: number) {
  return { bookId, dueDay: today + 14, renewed: false };
}
type Slip = ReturnType<typeof makeSlip>;
function renew(slip: Slip): Slip {
  return { ...slip, renewed: true };
}
```

<!-- ノート: makeSlip には戻り値の型を書いていません。Slip は、makeSlip が返す値の型と同じです。 -->

---

# 渡して確かめる

```ts
console.log(renew(makeSlip(7, 10)));
// => { bookId: 7, dueDay: 24, renewed: true }
```

| 札 | 型 | 値 |
| --- | --- | --- |
| `bookId` | `number` | `7` |
| `dueDay` | `number` | `24` |
| `renewed` | `boolean` | `true` |

参考資料は[サバイバルTypeScript「ReturnType<T>」](https://typescriptbook.jp/reference/type-reuse/utility-types/return-type)、[同「typeof型演算子」](https://typescriptbook.jp/reference/type-reuse/typeof-type-operator)です。説明とコード例は教材用に作成しています。

<!-- ノート: makeSlip が返した値を、そのまま renew に渡せます。 -->

---

<!-- _class: summary -->
# まとめ

ReturnType<typeof 関数> と書くと、関数の戻り値の型を取り出せます。

<!-- ノート: ReturnType<typeof 関数> と書くと、関数の戻り値の型を取り出せます。 -->
