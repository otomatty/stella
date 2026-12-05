---
sourceRefs: [SRC-mdn-js-closures-20261205, SRC-mdn-js-return-20261119, SRC-typescriptbook-functions-function-is-a-value, SRC-typescriptbook-functions-arrow-functions, SRC-mdn-js-addition-assignment-20261203]
id: 8-1-4
title: 作るたびに状態を分ける
takeaway: "外側の関数を呼び直すと、新しい変数を使う別の関数を作れます。"
introduces: []
requires: [クロージャ]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 8-1-4 作るたびに状態を分ける

<!-- ノート: 町の図書室に、東と西の二つの閲覧窓口があります。 -->

---

# 窓口ごとに番号を発行する

東の窓口で 11 と 12 を発行しました。
西の窓口の最初の人には、西の最初の番号である 11 を発行します。

<!-- ノート: 東で何枚発行しても、西の発行済みの枚数は変わりません。 -->

---

# 覚えること

外側の関数を呼び直すと、新しい変数を使う別の関数を作れます。

窓口ごとに `makeSeatIssuer()` を呼び、それぞれの戻り値を保管します。

<!-- ノート: 外側の関数を呼ぶたびに、その呼び出し専用の nextSeat が一つできます。 -->

---

# 東と西の発行関数を別々に作る

```ts
function makeSeatIssuer(): () => number {
  let nextSeat = 10;
  return () => {
    nextSeat += 1;
    return nextSeat;
  };
}
const east = makeSeatIssuer();
const west = makeSeatIssuer(); // 別の nextSeat を用意する
console.log(east()); // => 11
console.log(east()); // => 12
console.log(west()); // => 11
```

<!-- ノート: east と west が読む変数は、名前は同じでも別々です。東で番号を進めたあとも、西は初期値の 10 から始まります。 -->

---

# どちらの変数が変わるか確かめる

| 呼び出し | 東の番号 | 西の番号 |
| --- | --- | --- |
| 1 回目の `east()` | 11 | 10 |
| 2 回目の `east()` | 12 | 10 |
| 1 回目の `west()` | 12 | 11 |

参考資料は[MDN「Closures」](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures)です。説明とコード例は教材用に作成しています。

<!-- ノート: 作成を二度行うのが大切です。たとえば west に east を代入すると、同じ関数を別名で呼ぶことになり、東と西で変数を共有します。 -->

---

<!-- _class: summary -->
# まとめ

外側の関数を呼び直すと、新しい変数を使う別の関数を作れます。

<!-- ノート: 外側の関数を呼び直すと、新しい変数を使う別の関数を作れます。 -->
