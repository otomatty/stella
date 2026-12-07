---
sourceRefs: [SRC-typescriptbook-type-reuse-indexed-access-types, SRC-typescriptbook-type-reuse-typeof-type-operator, SRC-typescriptbook-values-types-variables-object-properties-of-objects]
id: 1-1-2
title: プロパティの型を取り出す
takeaway: "(typeof 値)[\"プロパティ名\"] と書くと、その項目の部分だけの型を取り出せます。"
introduces: []
requires: []
header: "開発ラボG 課題 第1部"
---

<!-- _class: lead -->
# 1-1-2 プロパティの型を取り出す

<!-- ノート: 町の図書室の受付表から、開館時間の部分だけの型を作ります。 -->

---

# 開館時間の部分だけを受け取りたい

受付表には、場所・開館時間・係の人数が入っています。
開館時間の部分だけを受け取る関数の、引数の型を作りたいと思います。

<!-- ノート: 受付表全体ではなく、開館時間の項目だけを受け取りたい場面です。 -->

---

# 覚えること

(typeof 値)["プロパティ名"] と書くと、その項目の部分だけの型を取り出せます。

インデックスアクセス型は、型に対してブラケット表記法を使います。

<!-- ノート: typeof で値の型を取り、続く角かっこで、取り出したい項目の名前を文字列で書きます。 -->

---

# 受付表から開館時間の型を作る

```ts
const DESK = { place: "中央", hours: { open: 9, close: 17 }, staff: 2 };
type DeskHours = (typeof DESK)["hours"]; // => { open: number; close: number }
function closeAt(h: DeskHours): number {
  return h.close;
}
console.log(closeAt(DESK.hours)); // => 17
```

<!-- ノート: typeof DESK は受付表全体の型です。角かっこに hours を書くと、hours の部分だけの型になります。 -->

---

# 取り出す項目を変えて確かめる

| 書き方 | 取り出した型 |
| --- | --- |
| `(typeof DESK)["place"]` | `string` |
| `(typeof DESK)["hours"]` | `{ open: number; close: number }` |
| `(typeof DESK)["staff"]` | `number` |

参考資料は[サバイバルTypeScript「インデックスアクセス型」](https://typescriptbook.jp/reference/type-reuse/indexed-access-types)、[同「typeof型演算子」](https://typescriptbook.jp/reference/type-reuse/typeof-type-operator)です。説明とコード例は教材用に作成しています。

<!-- ノート: 角かっこの中の名前を変えると、その項目の型が取り出せます。 -->

---

<!-- _class: summary -->
# まとめ

(typeof 値)["プロパティ名"] と書くと、その項目の部分だけの型を取り出せます。

<!-- ノート: (typeof 値)["プロパティ名"] と書くと、その項目の部分だけの型を取り出せます。 -->
