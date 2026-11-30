---
sourceRefs: [SRC-typescriptbook-values-types-variables-type-alias, SRC-typescriptbook-values-types-variables-union, SRC-typescriptbook-functions-function-declaration, SRC-typescriptbook-values-types-variables-string, SRC-typescriptbook-values-types-variables-boolean, SRC-typescriptbook-functions-function-parameters, SRC-typescriptbook-values-types-variables-structural-subtyping]
id: 1-1-4
title: ユニオン型に名前を付ける
takeaway: "type でユニオン型に名前を付けると、複数の関数で同じ型を使えます。"
introduces: []
requires: ["ユニオン型"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 1-1-4 ユニオン型に名前を付ける

<!-- ノート: 同じ会員番号から、受付票と予約票の文字列を作ります。二つの関数で使う型に、名前を付けます。 -->

---

# 同じ会員番号の型を複数の関数で使う

会員番号を受付票にも予約票にも表示します。どちらの関数も同じ種類の会員番号を受け取ります。

<!-- ノート: 受付票と予約票は、どちらも文字列か数値の会員番号を受け取ります。関数ごとに型を書いていると、同じ定義を繰り返すことになります。 -->

---

# 覚えること

type でユニオン型に名前を付けると、複数の関数で同じ型を使えます。

<!-- ノート: 02章で使った type は、ユニオン型にも使えます。文字列か数値という型に MemberId と名付け、引数の型にその名前を書きます。名前を付けても、受け取れる値は変わりません。 -->

---

# 受付票と予約票に会員番号を使う

```ts
// 会員番号の型に名前を付ける
type MemberId = string | number;
// 受付用の文字列を作る
const deskTicket = (memberCode: MemberId): string => `受付:${memberCode}`;
// 予約用の文字列を作る
const holdTicket = (memberCode: MemberId): string => `予約:${memberCode}`;
// 同じ型を使う2つの関数を呼ぶ
console.log(deskTicket(28), holdTicket("R-8"));
// => "受付:28" "予約:R-8"
```

<!-- ノート: 最初の行で MemberId を定義し、二つの関数の引数に使っています。受付用の関数には28を、予約用の関数にはR-8を渡します。どちらも同じ型に合うので、それぞれの票の文字列を作れます。 -->

---

# 会員番号の別名にも真偽値は入らない

```ts
// 文字列か数値を表す型に名前を付ける
type MemberId = string | number;
// 型に含まれない真偽値は代入できない
const memberCode: MemberId = false;
// エラー: Type 'boolean' is not assignable to type 'MemberId'.
```

エラーに出る型名は `MemberId` です。その定義に戻ると、許される型は文字列か数値だと分かります。

説明とコード例は教材用に作成しています。

- [サバイバルTypeScript: 型エイリアス](https://typescriptbook.jp/reference/values-types-variables/type-alias)
- [サバイバルTypeScript: ユニオン型](https://typescriptbook.jp/reference/values-types-variables/union)

<!-- ノート: false は真偽値なので、MemberId には代入できません。MemberId の定義を見ると、文字列か数値を使う型だと分かります。会員番号の値を、そのどちらかに直します。 -->

---

<!-- _class: summary -->
# まとめ

type でユニオン型に名前を付けると、複数の関数で同じ型を使えます。

<!-- ノート: type でユニオン型に名前を付けると、複数の関数で同じ型を使えます。 -->

