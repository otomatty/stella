---
sourceRefs: [SRC-mdn-js-math-pi, SRC-wikipedia-ja-diameter, SRC-wikipedia-ja-pi, SRC-typescriptlang-handbook-basics-20261201]
id: 4-1-4
title: Math.PI で円周率を使う
takeaway: "Math.PI は円周率を表す数値で、丸い机の周囲は 2 * Math.PI * 半径で求められます。"
introduces: ["Math.PI","円周率"]
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 4-1-4 Math.PI で円周率を使う

<!-- ノート: 丸い閲覧机の縁に貼るテープの長さを計算します。半径から周囲の長さを求めるために、円周率を使います。 -->

---

# 丸い閲覧机の縁にテープを貼る

町の図書室で、丸い閲覧机の縁を保護します。
半径は分かっていますが、周囲の長さを計算するには何が必要でしょうか。

<!-- ノート: 半径を測っただけでは、テープを何メートル用意すればよいか分かりません。机を一周する長さを計算する必要があります。 -->

---

# 覚えること

Math.PI は円周率を表す数値で、丸い机の周囲は 2 * Math.PI * 半径で求められます。

<!-- ノート: 円周率は、円の周囲の長さを直径で割った比です。Math.PI から、およそ3.14159という近似値を読めます。直径は半径の2倍なので、それに円周率を掛けます。 -->

---

# 半径から周囲を求める

```ts
// 閲覧机の半径をメートルで用意する
const radius = 0.6;
// 直径に円周率を掛けて、周囲の長さを求める
const rimMeters = 2 * Math.PI * radius;
// 小数第2位までの文字列で表示する
console.log(rimMeters.toFixed(2));
// => "3.77"
```

<!-- ノート: radius には、メートルで測った半径の0.6を入れています。2と円周率と半径を掛けた値が、rimMeters に入ります。最後に小数第2位までの文字列にすると、3.77と表示されます。 -->

---

# Math.PI は呼び出さずに読む

```ts
// 数値である円周率を、関数のように呼ぼうとする
console.log(Math.PI());
// エラー: This expression is not callable.
// Type 'Number' has no call signatures.
```

参考資料は[MDN: Math.PI](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/Math/PI)です。説明とコード例は教材用に作成しています。

<!-- ノート: Math.PI は数値なので、関数のように呼び出せずエラーになります。後ろのかっこを取り、値としてそのまま読めば直せます。 -->

---

<!-- _class: summary -->
# まとめ

Math.PI は円周率を表す数値で、丸い机の周囲は 2 * Math.PI * 半径で求められます。

<!-- ノート: Math.PI は円周率を表す数値で、丸い机の周囲は2と円周率と半径を掛けて求められます。 -->
