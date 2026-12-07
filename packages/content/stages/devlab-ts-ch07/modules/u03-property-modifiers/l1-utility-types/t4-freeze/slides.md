---
sourceRefs: [SRC-typescriptbook-type-reuse-utility-types-readonly, SRC-typescriptbook-values-types-variables-object-readonly-property, SRC-typescriptbook-values-types-variables-object-spread-syntax-for-object, SRC-mdn-js-object-freeze-20261207]
id: 3-1-4
title: 実行時にも凍らせる
takeaway: "Object.freeze で作った値は、実行時にも書き換えを止められます。"
introduces: [Object.freeze]
requires: [Readonly]
header: "開発ラボG 課題 第1部"
---

<!-- _class: lead -->
# 3-1-4 実行時にも凍らせる

<!-- ノート: 町の図書室の掲示ケースに入れた貸出の決まりを、利用者が書き換えられないようにしたい場面です。 -->

---

# 貸出の決まりを書き換えさせない

掲示ケースには、貸出日数と貸出冊数の決まりが入っています。
型の Readonly を付けても、実行時に書き換えられるかどうかが、この動画の問いです。

<!-- ノート: 型の貼り紙と実行時の鍵のたとえで進めます。 -->

---

# 覚えること

Object.freeze で作った値は、実行時にも書き換えを止められます。

Readonly は型の検査だけに働きます。実行時に止めるには、値を凍結します。

<!-- ノート: 貼り紙は型、鍵は Object.freeze に当たります。 -->

---

# 写して凍結する

```ts
type Rules = { days: number; limit: number };
const RULES: Rules = { days: 14, limit: 5 };
const board = Object.freeze({ ...RULES }); // 写した値を凍結する
const loose: Rules = board;
try { loose.days = 21; } catch {} // 書き換えを試す
console.log(board.days); // => 14
```

<!-- ノート: スプレッド構文で新しいオブジェクトを作り、その値を凍結します。書き換えを試しても days は 14 のままです。 -->

---

# Readonly だけの値と比べる

| 書き方 | 実行して読んだ `board.days` |
| --- | --- |
| `Readonly<Rules>` を付けるだけ | `21` |
| `Object.freeze({ ...RULES })` | `14` |

参考資料は[サバイバルTypeScript「オブジェクト型のreadonlyプロパティ」](https://typescriptbook.jp/reference/values-types-variables/object/readonly-property)、[同「Readonly<T>」](https://typescriptbook.jp/reference/type-reuse/utility-types/readonly)、[同「オブジェクトのスプレッド構文」](https://typescriptbook.jp/reference/values-types-variables/object/spread-syntax-for-object)です。説明とコード例は教材用に作成しています。

<!-- ノート: 同じ書き換えでも、Readonly だけの値は 21 に変わり、凍結した値は 14 のままです。 -->

---

<!-- _class: summary -->
# まとめ

Object.freeze で作った値は、実行時にも書き換えを止められます。

<!-- ノート: Object.freeze で作った値は、実行時にも書き換えを止められます。 -->
