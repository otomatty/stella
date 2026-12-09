---
id: 2-3-1
title: 全部・どれか・同じを判定する
takeaway: "has と every、some を組み合わせると、設備の一覧どうしの関係を判定できます。"
introduces: [部分集合]
requires: [Set.has]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-set-has-20261209, SRC-mdn-js-array-every-20261209, SRC-mdn-js-array-some-20261209, SRC-mdn-js-set-size-20261209, SRC-mdn-js-set-20261209]
---

<!-- _class: lead -->
# 2-3-1 全部・どれか・同じを判定する

<!-- ノート: 必須設備が全部あるか、候補の設備が一つでもあるか、別室と同じ設備かを調べたい。 -->

---

# 設備の一覧どうしを比べたい

必須の設備が全部あるか、候補の設備が一つでもあるかを調べたいと思います。
別の部屋と同じ設備かも調べたいと思います。

<!-- ノート: 個別の有無を使って、設備の一覧どうしを比べるには、どう書けばよいでしょうか。 -->

---

# 覚えること

has と every、some を組み合わせると、設備の一覧どうしの関係を判定できます。

<!-- ノート: has と every、some を組み合わせると、設備の一覧どうしの関係を判定できます。 -->

---

# 全部あるか、どれかあるか

```ts
const roomFixtures = new Set<string>(["画面", "机"]);
const wanted = ["画面", "マイク"];
console.log(wanted.every((code) => roomFixtures.has(code))); // false
console.log(wanted.some((code) => roomFixtures.has(code))); // true
```

`every` は全部が `true` のとき `true` を返します。`some` は一つでも `true` なら `true` を返します。

<!-- ノート: 画面は入っていますが、マイクは入っていません。 -->

---

# 同じ設備かを調べる

```ts
const roomFixtures = new Set<string>(["画面", "机"]);
const other = new Set<string>(["机", "画面"]);
const sameSize = other.size === roomFixtures.size;
const sameAll = [...other].every((code) => roomFixtures.has(code));
console.log(sameSize && sameAll); // true
```

件数が同じで、全部が入っていれば、同じ設備です。全部が入っている関係を部分集合と呼びます。空の候補では `every` は `true` です。

<!-- ノート: 件数と全件の確認を合わせます。 -->

---

<!-- _class: summary -->
# まとめ

has と every、some を組み合わせると、設備の一覧どうしの関係を判定できます。

<!-- ノート: has と every、some を組み合わせると、設備の一覧どうしの関係を判定できます。 -->
