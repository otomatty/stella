---
sourceRefs: [SRC-typescriptbook-type-reuse-utility-types-record, SRC-typescriptbook-values-types-variables-object-type-annotation-of-objects]
id: 5-1-1
title: 決まったキーを全部持つ
takeaway: "Record<Genre, number> と書くと、ジャンルが 1 つでも欠けた値をコンパイルエラーにできます。"
introduces: []
requires: [Record]
header: "開発ラボG 課題 第1部"
---

<!-- _class: lead -->
# 5-1-1 決まったキーを全部持つ

<!-- ノート: 町の図書室の蔵書数を、ジャンルごとに持ちます。 -->

---

# 全ジャンルの蔵書数をそろえたい

図書室の棚は、絵本・小説・案内書の三つのジャンルに分かれています。
ジャンルごとの蔵書数を、全ジャンル分そろえて持ちたい場面です。

<!-- ノート: ジャンルが 1 つでも抜けたら気づける型を考えます。 -->

---

# 覚えること

`Record<Genre, number>` と書くと、ジャンルが 1 つでも欠けた値をコンパイルエラーにできます。

<!-- ノート: 手で書いた型は、ジャンルが抜けていても気づけません。Record に替えると、ジャンルの数だけ項目が要ります。 -->

---

# 手で書いた型は抜けに気づけない

```ts
type Genre = "picture" | "novel" | "guide";
type Holdings = { picture: number; novel: number };
const holdings: Holdings = {
  picture: 12, novel: 30,
}; // 型検査は通る
```

<!-- ノート: Genre には guide がありますが、Holdings には guide がありません。それでもエラーになりません。 -->

---

# Record にすると抜けに気づける

```ts
type Holdings = Record<Genre, number>;
const holdings: Holdings = {
  picture: 12, novel: 30, guide: 8,
};
console.log(holdings.guide); // => 8
// guide を抜くとコンパイルエラーになります
```

<!-- ノート: 前のスライドの Genre を使います。guide を抜くと、型検査が通らなくなります。 -->

---

<!-- _class: summary -->
# まとめ

Record<Genre, number> と書くと、ジャンルが 1 つでも欠けた値をコンパイルエラーにできます。

<!-- ノート: Genre の項目を全部持つ型は、Record で作ります。 -->
