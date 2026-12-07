---
sourceRefs: [SRC-typescriptbook-functions-type-guard-functions, SRC-typescriptbook-type-reuse-utility-types-required, SRC-typescriptlang-handbook-narrowing-20261130, SRC-typescriptbook-values-types-variables-object-optional-property, SRC-mdn-js-logical-and-20261119, SRC-typescriptbook-values-types-variables-union]
id: 3-2-2
title: そろっているか確かめる
takeaway: "型述語 contact is Required<Contact> の判定が true なら、真の分岐で contact.mail を string として読めます。"
introduces: []
requires: [Required]
header: "開発ラボG 課題 第1部"
---

<!-- _class: lead -->
# 3-2-2 そろっているか確かめる

<!-- ノート: 町の図書室では、連絡先の用紙の項目が全部そろっているかを確かめてから、メールを名簿に写します。 -->

---

# そろった用紙だけを扱いたい

連絡先には、氏名、メール、電話があります。
メールと電話は省略できるので、空いたままの用紙があります。
全部そろっているときだけ、メールを名簿に写したい場面です。

<!-- ノート: 確かめた結果を、型にも伝えられれば、そろった用紙として mail を読めます。 -->

---

# 覚えること

型述語 contact is Required<Contact> の判定が true なら、真の分岐で contact.mail を string として読めます。

型述語は、戻り値の型に「引数 is 型」と書く注釈です。ここでは、型の部分を Required<Contact> に替えます。

<!-- ノート: 前に学んだ input is number と同じ形で、is のあとの型だけが違います。 -->

---

# 両方そろっているときだけ true を返す

```ts
type Contact = { fullName: string; mail?: string; phone?: string };
function isFull(contact: Contact): contact is Required<Contact> {
  const { mail, phone } = contact;
  return mail !== undefined && phone !== undefined; // 両方あれば true
}
function mailForList(contact: Contact): string {
  if (isFull(contact)) {
    return contact.mail; // この分岐では string
  }
  return "未記入";
}
```

<!-- ノート: 本体が返すのは真偽値です。戻り値の型に型述語を書くと、true の分岐で contact が Required<Contact> として扱われます。 -->

---

# 渡す連絡先を変えて確かめる

```ts
console.log(mailForList({ fullName: "山田", mail: "a@x.jp", phone: "0120-1234" })); // => a@x.jp
console.log(mailForList({ fullName: "山田", mail: "a@x.jp" })); // => 未記入
```

| 呼び出し | isFull | 返る値 |
| --- | --- | --- |
| mail と phone の両方あり | `true` | `"a@x.jp"` |
| phone なし | `false` | `"未記入"` |

戻り値の型を `boolean` や `contact is Contact` にすると、`return contact.mail;` は `string | undefined` を返すため、型が合いません。

参考資料は[サバイバルTypeScript「型ガード関数」](https://typescriptbook.jp/reference/functions/type-guard-functions)、[同「Required<T>」](https://typescriptbook.jp/reference/type-reuse/utility-types/required)です。説明とコード例は教材用に作成しています。

<!-- ノート: 片方でも空いていれば false です。true の分岐の中だけで mail が string になります。 -->

---

<!-- _class: summary -->
# まとめ

型述語 contact is Required<Contact> の判定が true なら、真の分岐で contact.mail を string として読めます。

<!-- ノート: 型述語 contact is Required<Contact> の判定が true なら、真の分岐で contact.mail を string として読めます。 -->
