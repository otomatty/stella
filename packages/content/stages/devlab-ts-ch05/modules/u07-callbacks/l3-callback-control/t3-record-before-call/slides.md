---
sourceRefs: [SRC-typescriptbook-functions-callback-functions, SRC-mdn-js-return-20261119, SRC-typescriptbook-statements-ternary-operator, SRC-mdn-js-comparison-20261119, SRC-mdn-js-array-push, SRC-typescriptbook-functions-pass-by-value]
id: 7-3-3
title: 呼び出す前に記録を残す
takeaway: "処理を始めた記録を先に追加し、そのあとにコールバック関数を呼んで結果を返します。"
introduces: []
requires: [コールバック関数]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 7-3-3 呼び出す前に記録を残す

<!-- ノート: 町の図書室で、閲覧席の点検を始めたときに記録を残します。 -->

---

# 点検を始めたことも確認したい

12 番の席を点検します。担当者は点検結果に加え、点検を開始したことも確認できるようにします。

<!-- ノート: 点検を始めた記録は「点検開始」です。点検を頼む処理は、記録を追加した直後に呼びます。 -->

---

# 覚えること

処理を始めた記録を先に追加し、そのあとにコールバック関数を呼んで結果を返します。

<!-- ノート: まず共有する記録に開始の文言を書きます。次の行で点検用の関数を実行し、返ってきた点検結果を返します。 -->

---

# 開始の記録を追加してから点検する

```ts
function seatCheck(
  log: string[], seatNo: number, inspectSeat: (seat: number) => string,
): string {
  log.push("点検開始"); // 開始を記録する
  return inspectSeat(seatNo);
}
const log: string[] = [];
const check = (seat: number): string => {
  console.log(log); // => ["点検開始"]
  return seat === 12 ? "使用可" : "要確認";
};
console.log(seatCheck(log, 12, check)); // => 使用可
```

<!-- ノート: 点検処理の中で記録を読むと、すでに点検開始が入っています。点検結果の「使用可」は、そのまま呼び出し元へ戻ります。 -->

---

# 呼び出した時点の記録を確かめる

| 実行順 | 処理 | 分かること |
| --- | --- | --- |
| 1 | `log.push("点検開始")` | 記録が増える |
| 2 | `inspectSeat(12)` | 処理の中から新しい記録を読める |
| 3 | 受付の関数が戻る | 「使用可」が返る |

参考資料は[サバイバルTypeScript: コールバック関数 (callback-functions)](https://typescriptbook.jp/reference/functions/callback-functions)、[return](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/return#description)です。説明とコード例は教材用に作成しています。

<!-- ノート: return は値を返して関数を終えます。return よりあとに開始記録を書くと、その行は実行されません。 -->

---

<!-- _class: summary -->
# まとめ

処理を始めた記録を先に追加し、そのあとにコールバック関数を呼んで結果を返します。

<!-- ノート: 処理を始めた記録を先に追加し、そのあとにコールバック関数を呼んで結果を返します。 -->
