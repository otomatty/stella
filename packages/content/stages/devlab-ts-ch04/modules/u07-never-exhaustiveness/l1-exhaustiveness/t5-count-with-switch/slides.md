---
sourceRefs: [SRC-typescriptbook-statements-switch, SRC-mdn-js-break-20261204, SRC-typescriptbook-statements-for-of, SRC-typescriptbook-statements-never, SRC-typescriptlang-handbook-narrowing-20261130, SRC-mdn-js-json-stringify-20261204, SRC-mdn-js-addition-assignment-20261203, SRC-mdn-js-switch-20261130, SRC-typescriptbook-statements-exception]
id: 7-1-5
title: 分岐を確認しながら分類ごとに数える
takeaway: "貸出経路ごとに switch で数え、break で次の資料へ進み、残った経路は default で確かめます。"
introduces: []
requires: [never, JSON.stringify, switch, case, default, break, 網羅性のチェック]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 7-1-5 分岐を確認しながら分類ごとに数える

<!-- ノート: 図書室の資料を、貸し出した経路ごとに数えます。 -->

---

# 貸出経路ごとの冊数が必要

資料は窓口か貸出機で貸し出します。記録は発生順に並んでいます。経路ごとの冊数を最後にまとめます。

<!-- ノート: 一冊ずつどちらの経路かを調べます。一冊を数えたら、残りの記録も処理します。 -->

---

# 覚えること

貸出経路ごとに switch で数え、break で次の資料へ進み、残った経路は default で確かめます。

<!-- ノート: この例の break は内側の switch を抜けます。ループの残りの処理を終えたら次の資料へ進み、全件を数え終わってから結果を表示します。 -->

---

# 貸出経路の一覧とカウンターを用意する

```ts
type LoanRoute = "desk" | "kiosk";
const routes: readonly LoanRoute[] = ["desk", "kiosk", "desk"];
let deskCount = 0;
let kioskCount = 0;
function rejectLoanRoute(route: never): never {
  throw new Error(`対象外: ${JSON.stringify(route)}`);
}
```

<!-- ノート: 窓口と貸出機のカウンターを 0 から始めます。候補として残った経路は、never を受け取る関数で確かめます。 -->

---

# 一冊を数えてから次の資料へ進む

用意した一覧を、先頭から一冊ずつ数えます。

```ts
for (const route of routes) {
  switch (route) {
    case "desk":
      deskCount += 1;
      break;
    case "kiosk":
      kioskCount += 1;
      break;
    default:
      rejectLoanRoute(route); // 未処理の経路が残ると型エラー
  }
}
console.log(deskCount, kioskCount); // => 2 1
```

参考資料は[サバイバルTypeScriptの「switch文」](https://typescriptbook.jp/reference/statements/switch)、[MDN の「break」](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/break)、[サバイバルTypeScriptの「for-of文」](https://typescriptbook.jp/reference/statements/for-of)、[サバイバルTypeScriptの「never型」](https://typescriptbook.jp/reference/statements/never)、[TypeScript Handbook の「Narrowing」](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)、[MDN の「JSON.stringify()」](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify)です。説明とコード例は教材用に作成しています。

<!-- ノート: 一冊目は窓口を増やし、break で内側の switch を抜けます。ここではループ内に後続処理がないので、次の一冊へ進みます。最後に窓口 2 冊、貸出機 1 冊と表示します。 -->

---

<!-- _class: summary -->
# まとめ

貸出経路ごとに switch で数え、break で次の資料へ進み、残った経路は default で確かめます。

<!-- ノート: 貸出経路ごとに switch で数え、break で次の資料へ進み、残った経路は default で確かめます。 -->
