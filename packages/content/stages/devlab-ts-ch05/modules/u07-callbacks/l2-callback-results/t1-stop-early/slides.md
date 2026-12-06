---
sourceRefs: [SRC-typescriptbook-functions-callback-functions, SRC-mdn-js-return-20261119, SRC-mdn-js-logical-not-20261119, SRC-mdn-js-comparison-20261119, SRC-typescriptbook-statements-for-of, SRC-mdn-js-for-of-20261205]
id: 7-2-1
title: 判定が決まったら呼び出しを止める
takeaway: "一つでも閲覧席を使えるかを調べるときは、最初の true で関数から戻ります。"
introduces: []
requires: [コールバック関数]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 7-2-1 判定が決まったら呼び出しを止める

<!-- ノート: 町の図書室で、すぐ使える閲覧席があるか確認します。 -->

---

# 使える席が一つあれば案内できる

候補の席は 4、8、11 です。受付に必要なのは、使える席が一つでもあるかという答えです。

<!-- ノート: どの席が使えるかは、そのときの利用状況で変わります。例では 8 番の席を使えるものとして調べます。 -->

---

# 覚えること

一つでも閲覧席を使えるかを調べるときは、最初の true で関数から戻ります。

<!-- ノート: 使える席が見つかった時点で、答えは true に決まります。ループの中で return すると、残りの席を調べずに関数が終わります。 -->

---

# 利用できる席が見つかったら戻る

```ts
function hasDesk(
  seats: readonly number[], canUseDesk: (seatNo: number) => boolean,
): boolean {
  for (const seatNo of seats) {
    if (canUseDesk(seatNo)) {
      return true; // 残りの席は調べない
    }
  }
  return false;
}
const canUse = (seatNo: number): boolean => seatNo === 8;
const seats = [4, 8, 11];
console.log(hasDesk(seats, canUse)); // => true
console.log(hasDesk([], canUse)); // => false
```

<!-- ノート: 4 番では false なので次へ進みます。8 番で true を返すと関数が終わり、11 番では canUseDesk を呼びません。 -->

---

# どちらの結果で止めるかを決める

| 確かめたいこと | ループの中で返す条件 | 最後まで進んだ結果 |
| --- | --- | --- |
| 一つでも使える | `canUseDesk(seatNo)` が真なら true | false |
| すべて使える | `!canUseDesk(seatNo)` が真なら false | true |

空の配列では判定を一度も呼ばず、ループのあとの戻り値を返します。

参考資料は[サバイバルTypeScript: コールバック関数 (callback-functions)](https://typescriptbook.jp/reference/functions/callback-functions)、[return](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/return#description)、[Logical NOT (!)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_NOT#description)です。説明とコード例は教材用に作成しています。

<!-- ノート: すべて使えるかを調べる場合は、一つでも使えない席が見つかると false で確定します。空の場合は使えない席も見つからないので、すべて使えるかの答えは true です。 -->

---

<!-- _class: summary -->
# まとめ

一つでも閲覧席を使えるかを調べるときは、最初の true で関数から戻ります。

<!-- ノート: 一つでも閲覧席を使えるかを調べるときは、最初の true で関数から戻ります。 -->
