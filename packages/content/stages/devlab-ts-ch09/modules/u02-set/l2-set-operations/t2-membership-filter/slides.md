---
id: 2-2-2
title: 別の集合にあるかで候補を選ぶ
takeaway: "Set の has を filter の条件に使うと、別の集合にもある値と、無い値を選び分けられます。"
introduces: [共通部分, 差集合, 対称差]
requires: [Set.has, 和集合]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-set-has-20261209, SRC-mdn-js-array-filter, SRC-mdn-js-set-constructor-20261209, SRC-mdn-js-set-20261209]
---

<!-- _class: lead -->
# 2-2-2 別の集合にあるかで候補を選ぶ

<!-- ノート: 両枠で使う設備と、片方だけで準備する設備を区別したい。 -->

---

# 共通の設備と片方だけの設備

午前と午後の設備が、それぞれ Set に入っています。
両枠で使う設備と、片方だけで準備する設備を区別したいと思います。

<!-- ノート: 別の時間帯にも希望があるかで、設備をどう選び分ければよいでしょうか。 -->

---

# 覚えること

Set の has を filter の条件に使うと、別の集合にもある値と、無い値を選び分けられます。

<!-- ノート: Set の has を filter の条件に使うと、別の集合にもある値と、無い値を選び分けられます。 -->

---

# 両方にある設備を選ぶ

```ts
const morning = new Set<string>(["画面", "机"]);
const afternoon = new Set<string>(["マイク", "画面"]);
const both = new Set(
  [...morning].filter((code) => afternoon.has(code)),
);
console.log([...both]); // [ '画面' ]
```

`filter` の条件に、別の Set の `has` を使います。両方にある値は共通部分です。

<!-- ノート: 午後に入っている設備だけが残ります。 -->

---

# 片方だけにある設備を選ぶ

```ts
const morning = new Set<string>(["画面", "机"]);
const afternoon = new Set<string>(["マイク", "画面"]);
const onlyMorning = [...morning].filter((code) => !afternoon.has(code));
console.log(onlyMorning); // [ '机' ]
```

`has` の結果を反転すると、別の Set に無い値が残ります。左右を替えて同じ選び方をし、つなげると片方だけの設備になります。

<!-- ノート: 左にあって右に無い値が差集合です。 -->

---

<!-- _class: summary -->
# まとめ

Set の has を filter の条件に使うと、別の集合にもある値と、無い値を選び分けられます。

<!-- ノート: Set の has を filter の条件に使うと、別の集合にもある値と、無い値を選び分けられます。 -->
