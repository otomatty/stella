---
sourceRefs: [SRC-typescriptbook-values-types-variables-object-index-signature, SRC-mdn-js-closures-20261205, SRC-typescriptbook-functions-callback-functions, SRC-mdn-js-string-length-20261130, SRC-mdn-js-comparison-20261119, SRC-typescriptbook-values-types-variables-string, SRC-mdn-api-console-log-20261205, SRC-mdn-glossary-cache-20261205]
id: 8-3-2
title: 入力ごとの結果を覚える
takeaway: "計算結果を入力ごとに保存すると、同じ入力が来たときに前の結果を返せます。"
introduces: [キャッシュ]
requires: [クロージャ]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 8-3-2 入力ごとの結果を覚える

<!-- ノート: 町の図書室で、棚札を印刷する前に表示幅を計算します。 -->

---

# 同じ棚札の幅を繰り返し求める

棚札 C3 を再印刷するときは、前に求めた表示幅を使えます。
別の棚札には、その文字列に合う幅が必要です。

<!-- ノート: この例では文字数を 2 倍した値を幅とします。空欄の幅は 0 です。 -->

---

# 覚えること

計算結果を入力ごとに保存すると、同じ入力が来たときに前の結果を返せます。

再利用するために結果を一時的に保存する仕組みを、キャッシュと呼びます。

<!-- ノート: 棚札ごとに値を探し、未登録のときだけ計算します。保存済みの 0 も計算結果です。 -->

---

# 棚札を見て保存済みの幅を探す

```ts
function keepWidths(calc: (code: string) => number): (code: string) => number {
  const widths: { [key: string]: number } = {};
  return (code) => {
    const key = `棚札:${code}`;
    const saved = widths[key];
    if (saved !== undefined) {
      return saved; // 保存済みならここで終わる
    }
    const width = calc(code);
    widths[key] = width;
    return width;
  };
}
```

<!-- ノート: 棚札ごとに違うキーを作るため、文字列の前に棚札という目印を付けます。キーが未登録なら widths から undefined が返ります。 -->

---

# 同じ入力の計算は一度だけ

```ts
const widthOf = keepWidths((code) => {
  console.log("計算");
  return code.length * 2;
});
console.log(widthOf("C3")); // => 計算、次の行に 4
console.log(widthOf("C3")); // => 4
console.log(widthOf("")); // => 計算、次の行に 0
console.log(widthOf("")); // => 0
```

前の例に続けて実行します。「計算」は、`"C3"` と `""` の最初の呼び出しで一度ずつ表示されます。

参考資料は[サバイバルTypeScript「インデックス型」](https://typescriptbook.jp/reference/values-types-variables/object/index-signature)、[MDN「Closures」](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures)、[サバイバルTypeScript「コールバック関数」](https://typescriptbook.jp/reference/functions/callback-functions)です。説明とコード例は教材用に作成しています。

<!-- ノート: 同じ C3 には保存済みの 4 が返ります。空文字列の幅 0 も undefined とは異なるので、二度目は計算しません。 -->

---

<!-- _class: summary -->
# まとめ

計算結果を入力ごとに保存すると、同じ入力が来たときに前の結果を返せます。

<!-- ノート: 計算結果を入力ごとに保存すると、同じ入力が来たときに前の結果を返せます。 -->
