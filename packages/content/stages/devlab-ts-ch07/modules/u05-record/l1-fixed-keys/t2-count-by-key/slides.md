---
sourceRefs: [SRC-typescriptbook-type-reuse-utility-types-record, SRC-typescriptbook-statements-for-of, SRC-mdn-api-console-log-20261205, SRC-typescriptbook-values-types-variables-union, SRC-mdn-js-for-20261204, SRC-typescriptbook-values-types-variables-let-and-const, SRC-mdn-js-increment-20261207, SRC-mdn-js-nullish-coalescing-20261203, SRC-mdn-js-property-accessors]
id: 5-1-2
title: キーごとに数える
takeaway: "全ジャンルを 0 で用意した Record に counts[genre]++ と書くと、ジャンルごとの数を増やせます。"
introduces: []
requires: [Record]
header: "開発ラボG 課題 第1部"
---

<!-- _class: lead -->
# 5-1-2 キーごとに数える

<!-- ノート: 町の図書室では、返却された本をジャンルごとに数えます。 -->

---

# 返却された本を、ジャンルごとに数える

返却台に、絵本・小説・案内の本が返ってきます。
ジャンルごとの冊数の札を 0 から始めて、本が 1 冊返るたびに、そのジャンルの札の数を 1 増やしたいと思います。

<!-- ノート: 札は絵本・小説・案内の 3 枚です。小説が 2 冊、案内が 1 冊返ってくると、札は 0・2・1 になります。 -->

---

# 覚えること

全ジャンルを 0 で用意した Record に、counts[genre]++ と書くと、ジャンルごとの数を増やせます。

キーが 3 つのジャンルに限られ、全部そろっているので、札が無い場合を考えなくて済みます。

<!-- ノート: 5-1-1 で見たとおり、Record<Genre, number> は全ジャンルのキーを持つ型です。 -->

---

# 返った本を 1 冊ずつ数える

```ts
type Genre = "picture" | "novel" | "guide";
const returned: Genre[] = ["novel", "novel", "guide"];
const counts: Record<Genre, number> = { picture: 0, novel: 0, guide: 0 };
for (const genre of returned) {
  counts[genre]++; // genre の札の数を 1 増やす
}
console.log(counts); // => { picture: 0, novel: 2, guide: 1 }
```

<!-- ノート: for-of で returned から 1 冊ずつ genre を取り出し、counts の該当する札を 1 増やします。 -->

---

# 返った本を変えて確かめる

| 返却された本 | counts |
| --- | --- |
| なし | `{ picture: 0, novel: 0, guide: 0 }` |
| `["guide"]` | `{ picture: 0, novel: 0, guide: 1 }` |
| `["novel", "novel", "guide"]` | `{ picture: 0, novel: 2, guide: 1 }` |

参考資料は[サバイバルTypeScript「Record<Keys, Type>」](https://typescriptbook.jp/reference/type-reuse/utility-types/record)、[同「for-of文」](https://typescriptbook.jp/reference/statements/for-of)です。説明とコード例は教材用に作成しています。

<!-- ノート: 全ジャンルの札を最初から用意してあるので、?? 0 のような備えは要りません。 -->

---

<!-- _class: summary -->
# まとめ

全ジャンルを 0 で用意した Record に counts[genre]++ と書くと、ジャンルごとの数を増やせます。

<!-- ノート: 全ジャンルを 0 で用意した Record に counts[genre]++ と書くと、ジャンルごとの数を増やせます。 -->
