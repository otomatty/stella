---
sourceRefs: [SRC-mdn-js-regexp-character-escape-20261204, SRC-mdn-js-regexp-reference-20261204, SRC-mdn-js-regexp-input-boundary-20261204, SRC-mdn-js-regexp-quantifier-20261204, SRC-typescriptbook-builtin-api-regexp]
id: 8-3-2
title: ドットそのものを照合する
takeaway: "正規表現でドットそのものを照合するときは、バックスラッシュを付けて書きます。"
introduces: ["エスケープ"]
requires: ["アンカー", "量指定子"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 8-3-2 ドットそのものを照合する

<!-- ノート: 町の図書室で、整理番号に決められた区切り記号があるかを確かめます。 -->

---

# 整理番号はドットで区切る

資料の整理番号は `A.12` のように、`A` と 2 桁の数字をドットで区切ります。
ハイフンや別の文字で区切った入力も届きます。

<!-- ノート: ドットがある場所に、違う記号を入れても通るかを見てみます。 -->

---

# 覚えること

正規表現でドットそのものを照合するときは、バックスラッシュを付けて書きます。

正規表現の `.` は、通常は改行などを除く任意の 1 文字に一致します。`\.` はドットそのものに一致します。このようにバックスラッシュを使って表す書き方をエスケープと呼びます。

<!-- ノート: 整理番号のこの位置には、ドットという文字を指定します。 -->

---

# ドットにだけ一致する形を書く

```ts
function isCatalogId(text: string): boolean {
  // 区切りの位置にドットそのものを指定する。
  return /^A\.\d{2}$/.test(text);
}
console.log(isCatalogId("A.12")); // => true
console.log(isCatalogId("A-12")); // => false
```

<!-- ノート: A.12 は一致します。A-12 のハイフンはドットと違うので一致しません。 -->

---

# バックスラッシュを外した式も試す

```ts
const pattern = /^A.\d{2}$/;
console.log(pattern.test("A-12")); // => true
console.log(pattern.test("AB12")); // => true
```

参考資料は[MDN の文字エスケープ](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Character_escape)、[Regular expressions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions)です。説明とコード例は教材用に作成しています。

<!-- ノート: ドットをそのまま書いた式では、ハイフンでも B でもその位置に入れます。区切りの文字を固定するには、ドットをエスケープします。 -->

---

<!-- _class: summary -->
# まとめ

正規表現でドットそのものを照合するときは、バックスラッシュを付けて書きます。

<!-- ノート: 正規表現でドットそのものを照合するときは、バックスラッシュを付けて書きます。 -->
