---
sourceRefs: [SRC-mdn-js-regexp-exec-20261204, SRC-mdn-js-regexp-capturing-group-20261204, SRC-typescriptbook-builtin-api-regexp, SRC-mdn-js-regexp-reference-20261204, SRC-mdn-js-regexp-input-boundary-20261204, SRC-mdn-js-regexp-quantifier-20261204, SRC-typescriptbook-tsconfig-nouncheckedindexedaccess, SRC-mdn-js-comparison-20261119, SRC-mdn-js-return-20261119]
id: 8-2-2
title: 一致した文字列の一部を取り出す
takeaway: "exec で照合し、キャプチャグループに一致した部分を添字で取り出します。"
introduces: ["exec", "キャプチャグループ"]
requires: ["アンカー", "量指定子"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 8-2-2 一致した文字列の一部を取り出す

<!-- ノート: 棚札を読んで、表示に使う数字だけを取り出します。 -->

---

# 棚札から数字だけを案内に使う

書架には `棚27` のような札があります。
場所の案内には「棚」を除いた `27` を使い、札の形が違う場合は読み直しを案内します。

<!-- ノート: 一致したかと、一致した中のどこが棚番号かを確かめます。 -->

---

# 覚えること

exec で照合し、キャプチャグループに一致した部分を添字で取り出します。

`exec` は照合の結果を返します。取り出したい部分を括弧で囲んだものをキャプチャグループと呼びます。

<!-- ノート: この式では数字の部分を括弧に入れます。一致したら、括弧の部分も結果から読めます。 -->

---

# 棚札から一つ目のグループを読む

```ts
function shelfDigits(text: string): string {
  const match = /^棚(\d+)$/.exec(text);
  if (match === null) {
    return "棚を確認";
  }
  // 添字 1 から最初の括弧の中身を読む。
  const digits = match[1];
  return digits ?? "棚を確認";
}
console.log(shelfDigits("棚27")); // => 27
console.log(shelfDigits("箱27")); // => 棚を確認
```

<!-- ノート: 箱27は一致せず、exec の結果は null です。一致したときも課題の型設定では添字から読んだ値に undefined が残るので、値がない場合の案内を指定します。 -->

---

# 一致全体と括弧の中身を見分ける

```ts
const match = /^棚(\d+)$/.exec("棚27");
if (match !== null) {
  console.log(match[0]); // => 棚27
  console.log(match[1]); // => 27
}
```

参考資料は[RegExp.prototype.exec()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/exec)、[Capturing group の (...)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Capturing_group)です。説明とコード例は教材用に作成しています。

<!-- ノート: 添字 0 には照合で一致した全体、添字 1 以降には括弧ごとに一致した部分が入ります。棚27から取り出したい数字は添字 1 です。 -->

---

<!-- _class: summary -->
# まとめ

exec で照合し、キャプチャグループに一致した部分を添字で取り出します。

<!-- ノート: exec で照合し、キャプチャグループに一致した部分を添字で取り出します。 -->
