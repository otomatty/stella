---
sourceRefs: [SRC-typescriptbook-values-types-variables-array-array-operations, SRC-typescriptbook-values-types-variables-array-how-to-access-elements-in-an-array, SRC-mdn-js-array-unshift-20261204, SRC-mdn-js-array-push, SRC-mdn-js-comparison-20261119, SRC-mdn-js-return-20261119]
id: 4-3-1
title: 配列の先頭に追加する
takeaway: "優先予約の札を作業用の配列の先頭に置くときは unshift を使います。"
introduces: ["unshift"]
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 4-3-1 配列の先頭に追加する

<!-- ノート: 町の図書室で、予約本の受け渡しに使う札を並べます。 -->

---

# 優先予約を先に取り出せるようにする

予約台帳には 3 番、5 番の順に札が並んでいます。
今日の作業では、優先予約の 8 番を最初に置きます。

<!-- ノート: 予約台帳の並びは、そのまま残します。今日の作業順だけに優先予約を足します。 -->

---

# 覚えること

優先予約の札を作業用の配列の先頭に置くときは unshift を使います。

<!-- ノート: unshift は配列の先頭に要素を追加するメソッドです。呼び出した配列自体が変わるので、作業用の配列を用意します。 -->

---

# 作業用の配列を作って先頭に足す

```ts
function holdQueue(cards: readonly number[]): number[] {
  const queue = [...cards]; // 台帳の札から作業用の配列を作る
  queue.unshift(8); // 作業用の先頭に優先予約を置く
  return queue;
}
const cards = [3, 5];
console.log(holdQueue(cards)); // => [8, 3, 5]
console.log(cards); // => [3, 5]
```

<!-- ノート: 角かっこの中の三つの点で、台帳の札を新しい配列に並べます。unshift を呼ぶと queue の先頭に 8 が入り、3 と 5 は順序を保ったまま後ろへ移ります。 -->

---

# 先頭に札を足したあとの順番

作業用の配列に 8 番の札を足したあと、作業順はどうなりますか？

- A. 3 → 5 → 8
- B. 8 → 3 → 5
- C. 8 → 5 → 3

参考資料は[サバイバルTypeScript: 配列の操作](https://typescriptbook.jp/reference/values-types-variables/array/array-operations)です。説明とコード例は教材用に作成しています。

<!-- ノート: 5 秒考えます。答えは B です。A は末尾へ足したときの順です。B のとおり 8 のあとに 3 と 5 が続きます。C のように元の札の順序は逆転しません。 -->

---

<!-- _class: summary -->
# まとめ

優先予約の札を作業用の配列の先頭に置くときは unshift を使います。

<!-- ノート: 優先予約の札を作業用の配列の先頭に置くときは unshift を使います。 -->
