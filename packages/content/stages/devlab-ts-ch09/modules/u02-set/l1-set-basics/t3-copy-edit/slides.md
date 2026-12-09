---
id: 2-1-3
title: 有無を見てコピーの選択を切り替える
takeaway: "Set をコピーして has で調べ、入っていれば delete、無ければ add と切り替えます。"
introduces: [Set.has, Set.add, Set.delete]
requires: [Set]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-set-has-20261209, SRC-mdn-js-set-constructor-20261209, SRC-mdn-js-set-delete-20261209, SRC-mdn-js-set-add-20261209, SRC-typescriptbook-builtin-api-set]
---

<!-- _class: lead -->
# 2-1-3 有無を見てコピーの選択を切り替える

<!-- ノート: 確定済みの設備一覧を残し、予約案で選択を切り替えたい。 -->

---

# 予約案の設備を切り替えたい

確定済みの設備の一覧は、そのまま残したいと思います。
予約案では、選ばれていたら外し、無ければ足したいと思います。

<!-- ノート: この切り替えは、どう書けばよいでしょうか。 -->

---

# 覚えること

Set をコピーして has で調べ、入っていれば delete、無ければ add と切り替えます。

<!-- ノート: Set をコピーして has で調べ、入っていれば delete、無ければ add と切り替えます。 -->

---

# コピーして入っているかを調べる

```ts
const fixtureCodes = new Set<string>(["画面", "机"]);
const draft = new Set(fixtureCodes);
console.log(draft.has("画面")); // true
```

`new Set` にコピーしたい Set を渡すと、同じ要素の新しい Set ができます。`has` は入っているかを真偽値で返します。

<!-- ノート: 予約案 draft を編集し、確定済みの一覧は残します。 -->

---

# 入っていれば外し、無ければ足す

```ts
const draft = new Set(["画面", "机"]);
if (draft.has("画面")) {
  draft.delete("画面");
} else {
  draft.add("画面");
}
```

入っていれば `delete` で取り除き、無ければ `add` で最後に足します。

<!-- ノート: 分岐の両側に `delete` と `add` を置きます。 -->

---

<!-- _class: summary -->
# まとめ

Set をコピーして has で調べ、入っていれば delete、無ければ add と切り替えます。

<!-- ノート: Set をコピーして has で調べ、入っていれば delete、無ければ add と切り替えます。 -->
