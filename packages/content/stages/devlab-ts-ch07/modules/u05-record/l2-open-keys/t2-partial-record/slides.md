---
sourceRefs: [SRC-typescriptbook-type-reuse-utility-types-partial, SRC-typescriptbook-type-reuse-utility-types-record, SRC-typescriptbook-values-types-variables-object-optional-property, SRC-mdn-js-nullish-coalescing-20261203]
id: 5-2-2
title: 無いキーを許す Record
takeaway: "Partial<Record<Genre, number>> と書くと、一部のジャンルだけを持つ記録を作れます。"
introduces: []
requires: [Partial, Record]
header: "開発ラボG 課題 第1部"
---

<!-- _class: lead -->
# 5-2-2 無いキーを許す Record

<!-- ノート: 町の図書室の取り寄せの注文を、決めたジャンルだけ書いて持ちます。 -->

---

# 決めたジャンルだけ注文したい

取り寄せの注文には、絵本・小説・案内書の三つの欄があります。
冊数を決めたジャンルだけを書き、書かないジャンルは 0 冊として扱いたい場面です。

<!-- ノート: 全ジャンルをそろえる Record では、書かないジャンルが許されません。 -->

---

# 覚えること

`Partial<Record<Genre, number>>` と書くと、一部のジャンルだけを持つ記録を作れます。

<!-- ノート: Record で全ジャンルの型を作り、Partial で全項目を省略できる型にします。 -->

---

# Partial で包む

```ts
type Genre = "picture" | "novel" | "guide";
type Order = Partial<Record<Genre, number>>;
const order: Order = { novel: 2 };
```

<!-- ノート: novel だけを書いた注文です。picture と guide は書いていません。 -->

---

# 書かないジャンルは 0 冊として読む

```ts
console.log(order.picture ?? 0); // => 0
console.log(order.novel ?? 0); // => 2
```

<!-- ノート: 書かなかった picture は number か undefined なので、?? 0 で 0 冊として扱います。 -->

---

<!-- _class: summary -->
# まとめ

Partial<Record<Genre, number>> と書くと、一部のジャンルだけを持つ記録を作れます。

<!-- ノート: 書かなかったジャンルは、?? 0 で 0 冊として読みます。 -->
