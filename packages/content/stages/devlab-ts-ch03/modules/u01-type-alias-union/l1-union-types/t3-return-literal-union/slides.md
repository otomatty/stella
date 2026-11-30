---
sourceRefs: [SRC-typescriptbook-values-types-variables-literal-types, SRC-typescriptbook-values-types-variables-union, SRC-typescriptbook-functions-function-declaration, SRC-typescriptbook-statements-if-else, SRC-typescriptbook-values-types-variables-satisfies, SRC-typescriptbook-values-types-variables-boolean]
id: 1-1-3
title: 決まった値だけを返す型を書く
takeaway: "戻り値の型に値を | で並べると、その候補だけを返す関数になります。"
introduces: ["リテラル型"]
requires: ["ユニオン型","型の絞り込み"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 1-1-3 決まった値だけを返す型を書く

<!-- ノート: 受付で使う会員証の案内を作ります。紙の会員証と電子の会員証を、決まった表記で返す関数です。 -->

---

# 会員証の案内を二つの表記にそろえる

受付に出す会員証の案内を2種類にそろえます。別の表記が紛れると、同じ案内かどうかを判定しにくくなります。

<!-- ノート: 紙の会員証を、別の箇所では会員カードと返してしまうかもしれません。表記が違うと、同じ案内を文字列の一致で判定できなくなります。 -->

---

# 覚えること

戻り値の型に値を | で並べると、その候補だけを返す関数になります。

<!-- ノート: 特定の値だけを表す型を、リテラル型と呼びます。戻り値に二つの文字列を縦棒でつなぐと、返せる値をその二つに限れます。 -->

---

# 電子版なら「電子の会員証」を返す

```ts
// 受付で使う2種類の案内だけを返す
function cardNotice(digital: boolean): "紙の会員証" | "電子の会員証" {
  // 電子版のときは候補の1つを返す
  if (digital) {
    return "電子の会員証";
  }
  // それ以外はもう1つの候補を返す
  return "紙の会員証";
}
// 電子版の案内を表示する
console.log(cardNotice(true));
// => "電子の会員証"
```

<!-- ノート: digital が true なら、最初の分岐で電子の会員証を返します。false なら、その先で紙の会員証を返します。今回は true を渡すので、電子の会員証と表示されます。 -->

---

# 候補にない「会員カード」は返せない

```ts
// 返せる案内を2種類に限る
function cardNotice(): "紙の会員証" | "電子の会員証" {
  // 候補にない表記は返せない
  return "会員カード";
  // エラー: Type '"会員カード"' is not assignable to type '"紙の会員証" | "電子の会員証"'.
}
```

同じ意味の言葉でも、文字列として違えば別の値です。型の候補と返す値の表記をそろえます。

説明とコード例は教材用に作成しています。

- [サバイバルTypeScript: リテラル型](https://typescriptbook.jp/reference/values-types-variables/literal-types)
- [サバイバルTypeScript: ユニオン型](https://typescriptbook.jp/reference/values-types-variables/union)

<!-- ノート: 会員カードという文字列は、戻り値の候補にありません。紙の会員証か電子の会員証の、どちらかの表記に直します。意味が近い言葉でも、文字列が違えば別の値です。 -->

---

<!-- _class: summary -->
# まとめ

戻り値の型に値を | で並べると、その候補だけを返す関数になります。

<!-- ノート: 戻り値の型に値を縦棒で並べると、その候補だけを返す関数になります。 -->

