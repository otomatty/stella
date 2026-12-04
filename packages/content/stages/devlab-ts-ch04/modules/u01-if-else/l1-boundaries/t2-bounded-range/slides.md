---
sourceRefs: [SRC-typescriptbook-values-types-variables-number, SRC-mdn-js-logical-and-20261119, SRC-mdn-js-comparison-20261119]
id: 1-1-2
title: 両端を確かめる
takeaway: "閲覧席の利用時間は、開始時刻を含み、終了時刻を含まないように両端を比べます。"
introduces: []
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 1-1-2 両端を確かめる

<!-- ノート: 町の図書室の閲覧席を、何時なら使えるか調べます。開始と終了の時刻で、判定がどう変わるかを見ます。 -->

---

# 閲覧席には利用できる時間がある

閲覧席は 9 時から使えます。
17 時に利用が終わるとき、どの時刻を利用可にするでしょうか。

<!-- ノート: 利用開始の 9 時と、利用終了の 17 時を比べます。時刻は 0 から 23 までの整数で扱います。 -->

---

# 覚えること

閲覧席の利用時間は、開始時刻を含み、終了時刻を含まないように両端を比べます。

<!-- ノート: 9 時ちょうどから利用できるので、9 以上の時刻が候補です。そこから、17 時より前の時刻に絞ります。 -->

---

# 開始と終了の条件を合わせる

```ts
// 閲覧席を使える時刻かを調べる
function readingSeatAvailable(hour: number): boolean {
  // 開始時刻は 9 時
  const opens = 9;
  // 終了時刻は 17 時
  const closes = 17;
  // 開始時刻以降で、終了時刻より前かを返す
  return opens <= hour && hour < closes;
}
// 開始時刻の前、ちょうど、後を確かめる
console.log(readingSeatAvailable(8), readingSeatAvailable(9), readingSeatAvailable(10));
// => false true true
// 終了時刻の前、ちょうど、後を確かめる
console.log(readingSeatAvailable(16), readingSeatAvailable(17), readingSeatAvailable(18));
// => true false false
```

<!-- ノート: 8 時では左側の比較が成り立ちません。9 時では両方が成り立ちます。17 時では左側を通っても右側が成り立たず、利用できません。 -->

---

# 終了時刻に等しい場合を確かめる

```ts
// 閲覧席の開始時刻と終了時刻を用意する
const opens = 9;
// 17 時に利用が終わる
const closes = 17;
// 終了時刻ちょうどを調べる
const hour = 17;
// 右端の比較を変えた結果を比べる
console.log(opens <= hour && hour < closes, opens <= hour && hour <= closes);
// => false true
```

参考資料は[サバイバルTypeScript: number型](https://typescriptbook.jp/reference/values-types-variables/number)、[MDN: Logical AND (&&)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_AND#description)です。説明とコード例は教材用に作成しています。

<!-- ノート: 右側もイコールを含めると、17 時ちょうどが利用可になります。終了時刻を除くため、右側には小なりだけを書きます。 -->

---

<!-- _class: summary -->
# まとめ

閲覧席の利用時間は、開始時刻を含み、終了時刻を含まないように両端を比べます。

<!-- ノート: 閲覧席の利用時間は、開始時刻を含み、終了時刻を含まないように両端を比べます。 -->
