---
sourceRefs: [SRC-typescriptbook-type-reuse-utility-types-omit, SRC-typescriptbook-values-types-variables-object-spread-syntax-for-object, SRC-typescriptbook-values-types-variables-object-shorthand-property-names, SRC-typescriptbook-values-types-variables-object-properties-of-objects, SRC-typescriptbook-values-types-variables-object-type-annotation-of-objects]
id: 4-1-3
title: 除いた項目を足して元に戻す
takeaway: "Omit で除いた項目は、スプレッド構文で写した値に書き足すと、元の型に戻ります。"
introduces: []
requires: []
header: "開発ラボG 課題 第1部"
---

<!-- _class: lead -->
# 4-1-3 除いた項目を足して元に戻す

<!-- ノート: 町の図書室で、番号の無い入会申込に受付番号を足して会員にします。 -->

---

# 受付番号を足して会員にする

入会申込には、氏名・暗証番号・電話・入会日が書いてあり、番号の欄は空いています。
受付番号の 7 を足して、会員にしたいと思います。

<!-- ノート: 4-1-2 の Member を使います。番号の枠が無い申込は Omit<Member, "id"> です。 -->

---

# 覚えること

申込の型は `Omit<Member, "id">` です。番号の枠がありません。
値を写して `id` を書き足すと、`Member` の形に戻ります。

<!-- ノート: 型を作り直すのではなく、値に項目を書き足します。 -->

---

# スプレッドで写して id を足す

```ts
type Member = { id: number; fullName: string; pin: string; phone: string; joinedOn: string };
const form = { fullName: "山田", pin: "4821", phone: "0120", joinedOn: "4月" };
function register(draft: Omit<Member, "id">, id: number): Member {
  return { ...draft, id }; // draft を写して id を足す
}
console.log(register(form, 7));
// => { fullName: "山田", pin: "4821", phone: "0120", joinedOn: "4月", id: 7 }
```

<!-- ノート: id は id: id の省略形です。足した id は最後に並びます。 -->

---

# id を足さないと通らない

```ts
function register(draft: Omit<Member, "id">, id: number): Member {
  return draft; // コンパイルエラー: id が足りない
}
```

<!-- ノート: 前のスライドの Member を使います。番号を足さなければ Member の形になりません。 -->

---

<!-- _class: summary -->
# まとめ

除いた項目は、スプレッド構文で写した値に書き足すと、元の型に戻ります。

<!-- ノート: スプレッドで項目を写し、足したい項目を続けて書きます。 -->
