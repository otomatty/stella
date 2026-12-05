---
sourceRefs: [SRC-mdn-js-object-entries-20261203, SRC-mdn-js-array-map-20261203, SRC-typescriptbook-values-types-variables-array-array-operations, SRC-typescriptbook-functions-callback-functions, SRC-typescriptbook-functions-rest-parameters, SRC-typescriptbook-statements-for-of, SRC-mdn-js-nullish-coalescing-assignment-20261205, SRC-mdn-js-array-push, SRC-mdn-js-division-20261205, SRC-mdn-js-array-length-20261204, SRC-mdn-api-console-log-20261205]
id: 10-2-6
title: グループを次の集計へ渡す
takeaway: "部屋ごとにまとめた閲覧記録を Object.entries で取り出し、その部屋の平均閲覧時間を求めます。"
introduces: []
requires: [コールバック関数, 残余引数, ??=]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 10-2-6 グループを次の集計へ渡す

<!-- ノート: 図書室で部屋ごとの平均閲覧時間を調べます。 -->

---

# 部屋をまとめた結果をもう一度使う

閲覧した部屋と時間が記録されています。
部屋ごとの記録を集める処理があれば、その結果から平均も出せます。

<!-- ノート: 部屋 1 は 10 分と 20 分、部屋 2 は 6 分です。同じ部屋の記録だけを集計します。 -->

---

# 覚えること

部屋ごとにまとめた閲覧記録を Object.entries で取り出し、その部屋の平均閲覧時間を求めます。

<!-- ノート: グループ化する関数から部屋ごとの配列を受け取り、各配列の合計をその配列の件数で割ります。 -->

---

# 部屋番号と記録の配列を受け取る

```ts
type Visit = { roomCode: number; minutes: number };
function groupDeskLogs(logs: readonly Visit[]): { [room: string]: Visit[] } {
  const rooms: { [room: string]: Visit[] } = {};
  for (const log of logs) {
    (rooms[String(log.roomCode)] ??= []).push(log); // 部屋別に足す
  }
  return rooms;
}
const logs = [{ roomCode: 1, minutes: 10 }, { roomCode: 2, minutes: 6 },
  { roomCode: 1, minutes: 20 }];
const sumTime = (...mins: number[]): number => mins.reduce((a, b) => a + b, 0);
for (const [room, group] of Object.entries(groupDeskLogs(logs))) {
  console.log(room, sumTime(...group.map((log) => log.minutes)) / group.length);
}
```

<!-- ノート: Object.entries は、キーと値を組にした配列を返します。room は部屋番号の文字列、group はその部屋の記録です。map で時間だけを出し、展開して sumTime に渡します。sumTime は 0 から順に足します。 -->

---

# グループの境目で集計を切り替える

| `groupDeskLogs(logs)` のキー | グループ内の閲覧時間 | 平均 |
| --- | --- | --- |
| `"1"` | 10 分、20 分 | 15 分 |
| `"2"` | 6 分 | 6 分 |

まとめる基準を選べるようにするなら、キーを作るコールバック関数を受け取ります。

参考資料は[MDN の Object.entries()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/entries)、[サバイバルTypeScriptのコールバック関数](https://typescriptbook.jp/reference/functions/callback-functions)、[残余引数](https://typescriptbook.jp/reference/functions/rest-parameters)です。説明とコード例は教材用に作成しています。

<!-- ノート: 記録のある部屋だけを処理するので、各配列には 1 件以上あります。部屋 1 は 30 を 2 で割ります。部屋 2 に移ると、6 を 1 で割ります。 -->

---

<!-- _class: summary -->
# まとめ

部屋ごとにまとめた閲覧記録を Object.entries で取り出し、その部屋の平均閲覧時間を求めます。

<!-- ノート: 部屋ごとにまとめた閲覧記録を Object.entries で取り出し、その部屋の平均閲覧時間を求めます。 -->
