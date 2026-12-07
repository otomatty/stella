---
sourceRefs: [SRC-typescriptbook-type-reuse-utility-types-partial, SRC-typescriptbook-type-reuse-utility-types-pick, SRC-typescriptbook-values-types-variables-object-spread-syntax-for-object, SRC-typescriptbook-values-types-variables-object-optional-property, SRC-typescriptbook-values-types-variables-object-type-annotation-of-objects]
id: 4-2-1
title: 取り出してから省略可能にする
takeaway: "Pick で取り出した項目を Partial で包むと、その項目だけを省略できる型になります。"
introduces: []
requires: [Pick, Partial]
header: "開発ラボG 課題 第1部"
---

<!-- _class: lead -->
# 4-2-1 取り出してから省略可能にする

<!-- ノート: 町の図書室の会員の情報から、氏名とメールだけを、変えたいほうだけ指定して更新します。 -->

---

# 変えたいほうだけを渡す

会員の情報には、番号・氏名・メール・暗証番号・電話・入会日が入っています。
更新できるのは氏名とメールだけで、変えたいほうだけを渡したいと思います。

<!-- ノート: 暗証番号や番号まで書き換えられては困ります。氏名もメールも、どちらか片方だけを渡せるようにします。 -->

---

# 覚えること

`Partial<Pick<Member, "fullName" | "mail">>` は、`Member` から氏名とメールだけを取り出し、どちらも省略できるようにした型です。

<!-- ノート: Pick が取り出す項目を決め、Partial がその項目に省略できる印を付けます。 -->

---

# 更新用の型で受け取る

```ts
type Member = { id: number; fullName: string; mail: string; pin: string; phone: string; joinedOn: string };
const yamada: Member = { id: 7, fullName: "山田", mail: "a@town.jp", pin: "4821", phone: "0120", joinedOn: "4月" };
type Edit = Partial<Pick<Member, "fullName" | "mail">>;
function applyEdit(member: Member, edit: Edit): Member {
  return { ...member, ...edit }; // 後ろの edit が優先される
}
console.log(applyEdit(yamada, { mail: "b@town.jp" }));
// => { id: 7, fullName: "山田", mail: "b@town.jp", pin: "4821", phone: "0120", joinedOn: "4月" }
```

<!-- ノート: edit にはメールだけを渡しています。氏名を書かなくても型検査は通り、氏名はそのまま残ります。 -->

---

# 渡す項目を変えて確かめる

| 呼び出し | 結果 |
| --- | --- |
| `applyEdit(yamada, {})` | 氏名もメールも変わらない |
| `applyEdit(yamada, { fullName: "山田花" })` | 氏名だけが変わる |
| `applyEdit(yamada, { id: 9 })` | コンパイルエラーになる |

参考資料は[サバイバルTypeScript「Pick<T, Keys>」](https://typescriptbook.jp/reference/type-reuse/utility-types/pick)、[同「Partial<T>」](https://typescriptbook.jp/reference/type-reuse/utility-types/partial)です。説明とコード例は教材用に作成しています。

<!-- ノート: id は Pick で取り出していないので、Edit には含まれません。 -->

---

<!-- _class: summary -->
# まとめ

Pick で取り出した項目を Partial で包むと、その項目だけを省略できる型になります。

<!-- ノート: 取り出す項目は Pick、省略できる印は Partial です。 -->
