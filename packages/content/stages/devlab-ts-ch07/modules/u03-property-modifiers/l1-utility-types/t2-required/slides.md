---
sourceRefs: [SRC-typescriptbook-type-reuse-utility-types-required, SRC-typescriptbook-type-reuse-utility-types-partial, SRC-mdn-js-nullish-coalescing-20261203, SRC-typescriptbook-values-types-variables-object-optional-property, SRC-typescriptbook-values-types-variables-object-spread-syntax-for-object]
id: 3-1-2
title: 全部そろった型
takeaway: "Required<T> を戻り値の型に使うと、T の省略できる項目がすべて必須になります。"
introduces: [Required]
requires: [Partial]
header: "開発ラボG 課題 第1部"
---

<!-- _class: lead -->
# 3-1-2 全部そろった型

<!-- ノート: 町の図書室では、連絡先の用紙に空いている項目があります。空いた項目に「なし」と入れて、全項目がそろった連絡先として扱います。 -->

---

# 空いている項目を補う

連絡先には、氏名、メール、電話があります。
メールと電話は省略できるので、空いたままの用紙があります。
空いている項目に「なし」と入れて、三つの項目がそろった連絡先にしたい場面です。

<!-- ノート: 氏名だけが書かれた用紙を、三つともそろった連絡先として扱いたいところです。 -->

---

# 覚えること

Required<T> を戻り値の型に使うと、T の省略できる項目がすべて必須になります。

Required<T> は、T のすべてのプロパティから、オプショナルであることを意味する ? を取り除くユーティリティ型です。

<!-- ノート: Partial とは逆向きの型です。Contact の mail と phone から ? が外れます。 -->

---

# 空いた項目を「なし」で補う

```ts
type Contact = { fullName: string; mail?: string; phone?: string };
function fillContact(contact: Contact): Required<Contact> {
  const mail = contact.mail ?? "なし"; // 空いていれば「なし」
  const phone = contact.phone ?? "なし";
  return { ...contact, mail, phone };
}
console.log(fillContact({ fullName: "山田" })); // => { fullName: "山田", mail: "なし", phone: "なし" }
```

<!-- ノート: 戻り値の型を Required<Contact> にすると、mail と phone も必ず文字列です。?? で補った値を、スプレッドのあとに書いて入れます。 -->

---

# 渡す項目を変えて確かめる

| 呼び出し | 返る値 |
| --- | --- |
| `fillContact({ fullName: "山田" })` | `{ fullName: "山田", mail: "なし", phone: "なし" }` |
| `fillContact({ fullName: "山田", mail: "a@x.jp" })` | `{ fullName: "山田", mail: "a@x.jp", phone: "なし" }` |

参考資料は[サバイバルTypeScript「Required<T>」](https://typescriptbook.jp/reference/type-reuse/utility-types/required)、[同「Partial<T>」](https://typescriptbook.jp/reference/type-reuse/utility-types/partial)です。説明とコード例は教材用に作成しています。

<!-- ノート: 空いていた項目だけが「なし」になります。書いてあった項目はそのままです。 -->

---

<!-- _class: summary -->
# まとめ

Required<T> を戻り値の型に使うと、T の省略できる項目がすべて必須になります。

<!-- ノート: Required<T> を戻り値の型に使うと、T の省略できる項目がすべて必須になります。 -->
