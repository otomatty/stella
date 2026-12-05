---
sourceRefs: [SRC-mdn-js-array-find-20261205, SRC-mdn-js-comparison-20261119, SRC-typescriptbook-functions-pass-by-value, SRC-mdn-api-console-log-20261205]
id: 10-2-2
title: 最初に合う要素を探す
takeaway: "窓口番号に合う最初の記録を find で探し、見つからなければ undefined を受け取ります。"
introduces: [find]
requires: [コールバック関数]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 10-2-2 最初に合う要素を探す

<!-- ノート: 窓口の記録を調べ、指定した窓口の最初の担当を確認します。 -->

---

# 窓口 12 の記録は二つある

窓口 8 の朝番、窓口 12 の昼番、窓口 12 の夕番の順に記録されています。
窓口 12 について最初の記録だけが必要です。

<!-- ノート: 窓口を調べる順番は、記録に書かれた順番です。窓口 99 の記録はありません。 -->

---

# 覚えること

窓口番号に合う最初の記録を find で探し、見つからなければ undefined を受け取ります。

<!-- ノート: find に渡す関数が true を返すと、その時点の要素が戻り値になります。 -->

---

# 窓口番号が等しくなった所で止める

```ts
type DeskLog = { deskNo: number; shiftLabel: string };
function firstDesk(
  deskLogs: readonly DeskLog[],
  deskNo: number,
): DeskLog | undefined {
  return deskLogs.find((log) => log.deskNo === deskNo); // 最初の一致を返す
}
const deskLogs = [
  { deskNo: 8, shiftLabel: "朝番" },
  { deskNo: 12, shiftLabel: "昼番" },
  { deskNo: 12, shiftLabel: "夕番" },
];
console.log(firstDesk(deskLogs, 12)?.shiftLabel); // => "昼番"
console.log(firstDesk(deskLogs, 99)); // => undefined
```

<!-- ノート: 窓口 8 は条件を満たしません。窓口 12 の昼番で条件を満たし、夕番を調べる前に止まります。 -->

---

# 見つかった記録から必要な欄を読む

| 呼び出し | 結果 |
| --- | --- |
| `firstDesk(deskLogs, 12)` | 窓口 12 の昼番の記録 |
| `firstDesk(deskLogs, 99)` | `undefined` |

`?.shiftLabel` を使うと、記録が見つかったときに担当の欄を読めます。

参考資料は[MDN の find()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/find)です。説明とコード例は教材用に作成しています。

<!-- ノート: どの記録も条件に合わなければ undefined です。受講環境では、filter の結果から先頭だけを読む書き方は lint で止まります。この場合は find を使います。 -->

---

<!-- _class: summary -->
# まとめ

窓口番号に合う最初の記録を find で探し、見つからなければ undefined を受け取ります。

<!-- ノート: 窓口番号に合う最初の記録を find で探し、見つからなければ undefined を受け取ります。 -->
