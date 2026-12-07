---
sourceRefs: [SRC-typescriptbook-type-reuse-utility-types-omit, SRC-typescriptbook-values-types-variables-object-spread-syntax-for-object, SRC-typescriptbook-values-types-variables-object-properties-of-objects, SRC-typescriptbook-values-types-variables-structural-subtyping, SRC-typescriptbook-values-types-variables-object-object-literal]
id: 4-1-2
title: 見せない項目を除く
takeaway: "Omit は型から項目を除くだけなので、値から除くには残す項目を 1 つずつ書きます。"
introduces: [Omit]
requires: []
header: "開発ラボG 課題 第1部"
---

<!-- _class: lead -->
# 4-1-2 見せない項目を除く

<!-- ノート: 町の図書室の会員の情報から、暗証番号だけを除いて外へ渡します。 -->

---

# 暗証番号だけを除いて渡す

会員の情報には、番号・氏名・暗証番号・電話・入会日が入っています。
外へ渡すときは、暗証番号だけを除きたいと思います。

<!-- ノート: 渡す先は貸出カードの印刷や外部の画面です。暗証番号が出てはいけません。 -->

---

# 覚えること

`Omit<Member, "pin">` は、`Member` から `pin` の項目を除いた型です。
型が変わるだけで、実行時の値は変わりません。

<!-- ノート: 値から pin を除くには、残す項目を 1 つずつ書いた新しいオブジェクトを返します。 -->

---

# スプレッドで返すと pin が残る

```ts
type Member = { id: number; fullName: string; pin: string; phone: string; joinedOn: string };
const yamada: Member = { id: 7, fullName: "山田", pin: "4821", phone: "0120", joinedOn: "4月" };
function toCard(member: Member): Omit<Member, "pin"> {
  return { ...member }; // 型検査は通る
}
console.log(toCard(yamada));
// => { id: 7, fullName: "山田", pin: "4821", phone: "0120", joinedOn: "4月" }
```

<!-- ノート: 戻り値の型は Omit ですが、スプレッドで写した値には pin が入ったままです。 -->

---

# 残す項目を 1 つずつ書く

```ts
function toCard(member: Member): Omit<Member, "pin"> {
  return {
    id: member.id,
    fullName: member.fullName,
    phone: member.phone,
    joinedOn: member.joinedOn,
  };
}
console.log(toCard(yamada));
// => { id: 7, fullName: "山田", phone: "0120", joinedOn: "4月" }
```

<!-- ノート: 前のスライドの Member と yamada を使います。pin を書かないので、新しい値には入りません。 -->

---

<!-- _class: summary -->
# まとめ

Omit は型から項目を除くだけなので、値から除くには残す項目を 1 つずつ書きます。

<!-- ノート: Omit は型を変え、値は変えません。 -->
