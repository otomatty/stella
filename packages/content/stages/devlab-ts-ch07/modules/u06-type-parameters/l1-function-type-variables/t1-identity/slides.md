---
sourceRefs: [SRC-typescriptbook-generics, SRC-typescriptbook-generics-type-variables, SRC-typescriptbook-statements-unknown]
id: 6-1-1
title: 入れた型のまま返す
takeaway: "型変数 T を使うと、入れた型がそのまま戻り値の型になります。"
introduces: [ジェネリクス, 型変数, 型引数]
requires: []
header: "開発ラボG 課題 第1部"
---

<!-- _class: lead -->
# 6-1-1 入れた型のまま返す

<!-- ノート: 町の図書室の受付に、本でも会員証でも入れられる貸出袋があります。 -->

---

# 貸出袋に入れた本を取り出す

受付の貸出袋に本を入れて、そのまま取り出します。
取り出したあとも、その本の題名を読めるようにしたい場面です。

<!-- ノート: 袋に入れる前は Book 型の値です。取り出したあとも Book 型として扱えるかどうかが、この動画の問いです。 -->

---

# 覚えること

型変数 T を使うと、入れた型がそのまま戻り値の型になります。

型を変数のように扱う書き方を、ジェネリクスと呼びます。

<!-- ノート: 型変数は、値ではなく型を入れる入れ物です。型変数に入れた型を、型引数と呼びます。 -->

---

# 型変数 T で受けて返す

```ts
type Book = { id: number; title: string };
function carry<T>(item: T): T {
  return item; // 入れた型 T のまま返す
}
const book: Book = { id: 1, title: "星の庭" };
const back = carry(book); // T は Book になる
console.log(back.title); // => 星の庭
```

<!-- ノート: carry の後ろの T が型変数の宣言です。引数の型にも戻り値の型にも同じ T を書くので、Book を入れると Book が返ります。 -->

---

# unknown で受けると型が消える

| 受け方 | 戻り値の型 | `title` を読めるか |
| --- | --- | --- |
| `item: unknown` で受ける | `unknown` | 読めない |
| `item: T` で受ける | 入れた型 (`Book`) | 読める |

参考資料は[サバイバルTypeScript「型変数（ジェネリクス）」](https://typescriptbook.jp/reference/generics)、[同「型変数」](https://typescriptbook.jp/reference/generics/type-variables)、[同「unknown型」](https://typescriptbook.jp/reference/statements/unknown)です。説明とコード例は教材用に作成しています。

<!-- ノート: unknown の値は、プロパティを読めず、Book の変数にも入れられません。T で受けると、入れた型が戻り値の型に残ります。 -->

---

<!-- _class: summary -->
# まとめ

型変数 T を使うと、入れた型がそのまま戻り値の型になります。

<!-- ノート: 型変数 T を使うと、入れた型がそのまま戻り値の型になります。 -->
