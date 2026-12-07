---
sourceRefs: [SRC-typescriptbook-type-reuse-typeof-type-operator, SRC-typescriptbook-functions-function-type-declaration, SRC-typescriptlang-handbook-typeof-types-20261201]
id: 1-2-1
title: 関数から型を作る
takeaway: "typeof に関数の名前を書くと、その関数と同じ形の型を作れます。"
introduces: []
requires: []
header: "開発ラボG 課題 第1部"
---

<!-- _class: lead -->
# 1-2-1 関数から型を作る

<!-- ノート: 町の図書室の貸出の関数と同じ形の関数を、別の場所で用意します。 -->

---

# 同じ形の関数を用意する

貸出の窓口には、本を貸し出す関数 lendBook があります。
本の番号と日数を受け取り、控えの文字を返します。
これと同じ形の関数を、別の場所で差し替えたい場面です。

<!-- ノート: 引数と戻り値の型を、もう一度書き写さずに済ませたいところです。 -->

---

# 覚えること

typeof に関数の名前を書くと、その関数と同じ形の型を作れます。

型の位置で typeof lendBook と書くと、lendBook の引数と戻り値の型をもつ関数の型になります。

<!-- ノート: 03章の typeof 値と同じ演算子です。値が関数のときも使えます。 -->

---

# lendBook の型に名前を付ける

```ts
function lendBook(bookId: number, days: number): string {
  return bookId + "番 " + days + "日";
}
type Lender = typeof lendBook;
const stub: Lender = (bookId, days) => "仮の控え";
console.log(stub(7, 14)); // => 仮の控え
```

<!-- ノート: Lender は、number を二つ受け取って string を返す関数の型です。stub には同じ形の関数を入れられます。 -->

---

# 書き方を比べて確かめる

| 書き方 | 結果 |
| --- | --- |
| `type Lender = typeof lendBook;` | lendBook と同じ形の関数の型になる |
| `type Lender = lendBook;` | 値の名前を型の位置に書いたのでコンパイルエラー |
| `type Lender = typeof lendBook();` | typeof に呼び出しを書いたのでコンパイルエラー |

参考資料は[サバイバルTypeScript「typeof型演算子」](https://typescriptbook.jp/reference/type-reuse/typeof-type-operator)、[同「関数の型の宣言」](https://typescriptbook.jp/reference/functions/function-type-declaration)、[TypeScript Handbook「Typeof Type Operator」](https://www.typescriptlang.org/docs/handbook/2/typeof-types.html)です。説明とコード例は教材用に作成しています。

<!-- ノート: 関数の名前は値なので、型の位置に使うには typeof が要ります。 -->

---

<!-- _class: summary -->
# まとめ

typeof に関数の名前を書くと、その関数と同じ形の型を作れます。

<!-- ノート: typeof に関数の名前を書くと、その関数と同じ形の型を作れます。 -->
