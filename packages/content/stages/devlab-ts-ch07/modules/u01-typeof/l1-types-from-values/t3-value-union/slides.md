---
sourceRefs: [SRC-typescriptbook-type-reuse-typeof-type-operator, SRC-typescriptbook-type-reuse-indexed-access-types, SRC-typescriptbook-tips-generates-type-from-object-key, SRC-typescriptbook-values-types-variables-const-assertion, SRC-typescriptbook-values-types-variables-literal-types, SRC-typescriptbook-values-types-variables-union, SRC-typescriptbook-tips-generates-type-of-element-from-array]
id: 1-1-3
title: 値の型をすべて集める
takeaway: "(typeof 値)[keyof typeof 値] と書くと、オブジェクトの値の型をすべて集めた 1 つのユニオン型を作れます。"
introduces: []
requires: []
header: "開発ラボG 課題 第1部"
---

<!-- _class: lead -->
# 1-1-3 値の型をすべて集める

<!-- ノート: 町の図書室では、閲覧室の名前の一覧から、名前として使える文字列だけを受け付けたい場面があります。 -->

---

# 一覧にある名前だけを受け付ける

図書室の掲示板には、閲覧室の名前が三つ貼ってあります。案内票に書けるのは、この三つの名前だけにしたいところです。
一覧にない「読書室」を書いた案内票は、受け付けたくありません。

<!-- ノート: 名前の一覧は、静読室・会話室・こども室の三つです。 -->

---

# 覚えること

(typeof 値)[keyof typeof 値] と書くと、オブジェクトの値の型をすべて集めた 1 つのユニオン型を作れます。

keyof typeof で三つのキーの名前を集め、そのキーで値を読むと、値の型が並びます。

<!-- ノート: 一覧に項目を足すと、集めた型にも名前が増えます。 -->

---

# 一覧から名前の型を作る

```ts
const AREAS = { quiet: "静読室", group: "会話室", kids: "こども室" } as const;
type AreaName = (typeof AREAS)[keyof typeof AREAS];
const room: AreaName = "会話室";
console.log(room); // => 会話室
// const wrong: AreaName = "読書室"; // 一覧にない名前はエラー
```

<!-- ノート: as const を付けるので、値は "静読室" のような文字列そのものの型です。AreaName は "静読室" | "会話室" | "こども室" になります。 -->

---

# 配列でも同じ形で集める

```ts
const ROOMS = ["静読室", "会話室", "こども室"] as const;
type RoomName = (typeof ROOMS)[number];
const first: RoomName = ROOMS[0];
console.log(first); // => 静読室
```

参考資料は[サバイバルTypeScript「インデックスアクセス型」](https://typescriptbook.jp/reference/type-reuse/indexed-access-types)、[同「オブジェクトからキーの型を生成する」](https://typescriptbook.jp/tips/generates-type-from-object-key)です。説明とコード例は教材用に作成しています。

<!-- ノート: 配列では、キーの代わりに number を書くと、全要素の型が集まります。 -->

---

<!-- _class: summary -->
# まとめ

(typeof 値)[keyof typeof 値] と書くと、オブジェクトの値の型をすべて集めた 1 つのユニオン型を作れます。

<!-- ノート: 一覧の値の型を、手で写さずに集められます。 -->
