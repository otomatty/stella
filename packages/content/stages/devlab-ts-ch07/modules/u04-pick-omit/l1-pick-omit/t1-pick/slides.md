---
sourceRefs: [SRC-typescriptbook-type-reuse-utility-types-pick, SRC-typescriptbook-values-types-variables-object-properties-of-objects, SRC-typescriptbook-values-types-variables-object-object-literal]
id: 4-1-1
title: 要る項目だけ取り出す
takeaway: "Pick は、型から指定した項目だけを取り出した型です。"
introduces: [Pick]
requires: []
header: "開発ラボG 課題 第1部"
---

<!-- _class: lead -->
# 4-1-1 要る項目だけ取り出す

<!-- ノート: 町の図書室の会員の情報から、貸出カードに印字する項目だけを扱います。 -->

---

# 番号と氏名だけを扱う

会員の情報には、番号・氏名・暗証番号・電話・入会日が入っています。
貸出カードに印字するのは、番号と氏名だけです。

<!-- ノート: 5 つの項目のうち、2 つだけを扱う型がほしい場面です。 -->

---

# 覚えること

`Pick<Member, "id" | "fullName">` は、`Member` から `id` と `fullName` だけを取り出した型です。
取り出す項目の名前は、縦棒でつなぎます。

<!-- ノート: 項目ごと、型ごと取り出します。 -->

---

# 取り出した型で値を返す

```ts
type Member = { id: number; fullName: string; pin: string; phone: string; joinedOn: string };
type LoanCard = Pick<Member, "id" | "fullName">;
function toLoanCard(member: Member): LoanCard {
  return { id: member.id, fullName: member.fullName };
}
console.log(toLoanCard(yamada));
// => { id: 7, fullName: "山田" }
```

<!-- ノート: yamada は番号 7、氏名 山田の会員です。 -->

---

<!-- _class: summary -->
# まとめ

Pick は、型から指定した項目だけを取り出した型です。

<!-- ノート: 項目の名前は縦棒でつなぎます。 -->
