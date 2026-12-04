---
sourceRefs: [SRC-mdn-js-string-slice, SRC-mdn-js-number-20261119, SRC-mdn-js-trim-20261119, SRC-typescriptbook-values-types-variables-number, SRC-mdn-js-comparison-20261119, SRC-mdn-js-return-20261119]
id: 8-2-3
title: 末尾 1 文字を分ける
takeaway: "末尾の区分符号を slice(-1) で取り、手前の文字列を slice(0, -1) で取り出します。"
introduces: []
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 8-2-3 末尾 1 文字を分ける

<!-- ノート: 町の図書室で、返却通知に付いた区分符号を読み取ります。 -->

---

# 返却通知の最後に区分符号が付く

返却通知 `7R` は、返却番号が `7`、区分符号が `R` です。
番号は 1 桁の場合も 2 桁以上の場合もあります。

<!-- ノート: 番号の桁数が違っても、区分符号は決まって入力の末尾にあります。 -->

---

# 覚えること

末尾の区分符号を slice(-1) で取り、手前の文字列を slice(0, -1) で取り出します。

`-1` は末尾から数えて 1 文字目の位置です。`slice` の終端には、その位置の文字を含めません。

<!-- ノート: 最後の位置を片方の開始、もう片方の終端に使います。 -->

---

# 区分と番号を別々に読む

```ts
function readReturn(text: string): [string, string] | string {
  const mark = text.slice(-1);
  const serial = text.slice(0, -1);
  // この通知の区分は R。番号が空なら受け付けない。
  if (mark !== "R" || serial.trim() === "") {
    return "通知を確認";
  }
  return [serial, mark];
}
console.log(readReturn("7R")); // => ["7","R"]
console.log(readReturn("R")); // => 通知を確認
```

<!-- ノート: R だけが届くと、末尾は R でも、その手前は空文字列です。その場合は読み直しを案内します。 -->

---

# 番号が長くても末尾は同じ位置から取る

```ts
const text = "28R";
console.log(text.slice(-1)); // => R
console.log(text.slice(0, -1)); // => 28
```

切り出した欄を数値として使う場合は、欄の値を変換して有限性などを確かめます。

参考資料は[String.prototype.slice()](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/String/slice)、[Number() constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/Number#return_value)です。説明とコード例は教材用に作成しています。

<!-- ノート: 番号が 2 桁でも、末尾から数える位置は同じです。取り出した文字列を何に使うかに合わせて、あとから値を確かめます。 -->

---

<!-- _class: summary -->
# まとめ

末尾の区分符号を slice(-1) で取り、手前の文字列を slice(0, -1) で取り出します。

<!-- ノート: 末尾の区分符号を slice(-1) で取り、手前の文字列を slice(0, -1) で取り出します。 -->
