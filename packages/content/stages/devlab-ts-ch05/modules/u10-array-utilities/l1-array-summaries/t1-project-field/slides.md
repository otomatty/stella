---
sourceRefs: [SRC-mdn-js-array-map-20261203, SRC-typescriptbook-functions-pass-by-value, SRC-mdn-js-return-20261119]
id: 10-1-1
title: 必要な欄だけ取り出す
takeaway: "返却記録から棚札だけの配列を作るには、map の中で各記録の棚札を返します。"
introduces: []
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 10-1-1 必要な欄だけ取り出す

<!-- ノート: 町の図書室では、返却記録に棚札と返却冊数を書きます。 -->

---

# 棚札だけの一覧を作る

返却記録には棚札と冊数が入っています。
棚の案内を作るときに使うのは棚札だけです。

<!-- ノート: 受付順に、児童の棚へ 2 冊、郷土の棚へ 5 冊が返されました。 -->

---

# 覚えること

返却記録から棚札だけの配列を作るには、map の中で各記録の棚札を返します。

<!-- ノート: map に渡す関数は、配列の要素を一つずつ受け取ります。その関数が返した値が、新しい配列に並びます。 -->

---

# 各記録から棚札を返す

```ts
type ReturnLog = { shelfCode: string; returnedCopies: number };
function shelfCodes(logs: readonly ReturnLog[]): string[] {
  return logs.map((log) => log.shelfCode); // 棚札だけを返す
}
const logs = [
  { shelfCode: "児童", returnedCopies: 2 },
  { shelfCode: "郷土", returnedCopies: 5 },
];
console.log(shelfCodes(logs)); // => ["児童", "郷土"]
console.log(shelfCodes([])); // => []
```

<!-- ノート: 最初の log からは児童、次の log からは郷土を返します。元の記録には棚札と冊数の両方が残ります。 -->

---

# 入力の順に棚札が並ぶ

| 呼び出し | 戻り値 |
| --- | --- |
| `shelfCodes(logs)` | `["児童", "郷土"]` |
| `shelfCodes([])` | `[]` |

棚札の代わりに `log.returnedCopies` を返すと、同じ順で冊数を取り出せます。

参考資料は[MDN の map()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map)です。説明とコード例は教材用に作成しています。

<!-- ノート: 空の配列では、棚札を選ぶ関数が一度も呼ばれません。冊数を取り出した結果は、合計や平均を出す処理に渡せます。 -->

---

<!-- _class: summary -->
# まとめ

返却記録から棚札だけの配列を作るには、map の中で各記録の棚札を返します。

<!-- ノート: 返却記録から棚札だけの配列を作るには、map の中で各記録の棚札を返します。 -->
