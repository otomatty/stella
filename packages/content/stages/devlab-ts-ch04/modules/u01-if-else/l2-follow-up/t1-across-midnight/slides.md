---
sourceRefs: [SRC-typescriptbook-values-types-variables-number, SRC-mdn-js-logical-or-20261119, SRC-mdn-js-comparison-20261119, SRC-mdn-js-return-20261119]
id: 1-2-1
title: 日付をまたぐ時間帯を判定する
takeaway: "夜間の返却時間は、20 時以降と翌朝 7 時より前に分けて、どちらかに入るかを調べます。"
introduces: []
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 1-2-1 日付をまたぐ時間帯を判定する

<!-- ノート: 町の図書室で、夜間の返却口が使える時刻を調べます。真夜中に時刻の数字が 0 に戻る場合を考えます。 -->

---

# 返却口は夜から翌朝まで使える

夜間の返却口は 20 時に開き、翌朝 7 時に閉まります。
時刻を 0 から 23 までの整数で受け取るとき、どこで区切ればよいでしょうか。

<!-- ノート: 返却口は 23 時にも 0 時にも使えます。日付が変わると時刻の数字が戻る点に注目します。 -->

---

# 覚えること

夜間の返却時間は、20 時以降と翌朝 7 時より前に分けて、どちらかに入るかを調べます。

<!-- ノート: 日付が変わる前は 20 時から 23 時まで、変わった後は 0 時から 6 時までです。二つに分けると、数値を比べて判定できます。 -->

---

# 夜の区間と朝の区間をつなぐ

```ts
// 夜間の返却口を使える時刻かを調べる
function nightDropAvailable(hour: number): boolean {
  // 20 時以降か、翌朝 7 時より前なら受け付ける
  return hour >= 20 || hour < 7;
}
// 日付が変わる前後を確かめる
console.log(nightDropAvailable(23), nightDropAvailable(0));
// => true true
```

<!-- ノート: 23 時は左側の条件が成り立ちます。0 時では左側は成り立ちませんが、右側の条件が成り立ちます。 -->

---

# 受付が切り替わる時刻を確かめる

```ts
// 夜間の返却口を使える時刻かを調べる
function nightDropAvailable(hour: number): boolean {
  // 夜と朝のどちらかの区間に入るかを返す
  return hour >= 20 || hour < 7;
}
// 開始時刻の前、ちょうど、後を確かめる
console.log(nightDropAvailable(19), nightDropAvailable(20), nightDropAvailable(21));
// => false true true
// 終了時刻の前、ちょうど、後を確かめる
console.log(nightDropAvailable(6), nightDropAvailable(7), nightDropAvailable(8));
// => true false false
```

参考資料は[サバイバルTypeScript: number型](https://typescriptbook.jp/reference/values-types-variables/number)、[MDN: Logical OR (||)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_OR#description)です。説明とコード例は教材用に作成しています。

<!-- ノート: 20 時になったら受付が始まります。7 時になった時点で右側の条件も成り立たなくなり、受付が終わります。 -->

---

<!-- _class: summary -->
# まとめ

夜間の返却時間は、20 時以降と翌朝 7 時より前に分けて、どちらかに入るかを調べます。

<!-- ノート: 夜間の返却時間は、20 時以降と翌朝 7 時より前に分けて、どちらかに入るかを調べます。 -->
