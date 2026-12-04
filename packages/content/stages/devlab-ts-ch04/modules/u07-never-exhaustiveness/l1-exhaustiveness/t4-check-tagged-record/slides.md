---
sourceRefs: [SRC-typescriptbook-values-types-variables-discriminated-union, SRC-typescriptlang-handbook-narrowing-20261130, SRC-typescriptbook-statements-never, SRC-typescriptbook-statements-switch, SRC-mdn-js-json-stringify-20261204, SRC-typescriptbook-statements-exception, SRC-mdn-js-switch-20261130, SRC-mdn-js-return-20261119]
id: 7-1-4
title: オブジェクト全体の候補を確かめる
takeaway: "共通のプロパティで型を分け、default ではオブジェクト全体を never 型の引数に渡します。"
introduces: []
requires: [never, JSON.stringify, switch, case, default, 網羅性のチェック]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 7-1-4 オブジェクト全体の候補を確かめる

<!-- ノート: 図書室で、返却記録から受付場所のコードを取り出します。 -->

---

# 返却場所によって読む項目が違う

返却記録には窓口と返却箱の二種類があります。窓口は受付番号、返却箱は箱の番号を持ちます。

<!-- ノート: どちらの記録かを確かめてから、それぞれが持つ番号を読みます。 -->

---

# 覚えること

共通のプロパティで型を分け、default ではオブジェクト全体を never 型の引数に渡します。

<!-- ノート: 共通のしるしでオブジェクトを見分ける型の組は、判別可能なユニオン型です。この例では channel で分けると、記録全体の型が絞られます。 -->

---

# 記録の候補と確認用の関数を用意する

```ts
type ReturnRecord =
  | { channel: "desk"; counterCode: string }
  | { channel: "box"; binCode: string };

function rejectReturn(record: never): never {
  throw new Error(`対象外: ${JSON.stringify(record)}`);
}
```

<!-- ノート: どちらの記録にも channel があります。desk の記録には counterCode、box の記録には binCode が付いています。残りの候補は、前と同じ never 型の引数で確認します。 -->

---

# channel で分けて、残りは記録ごと確かめる

続けて、記録を分ける関数を書きます。

```ts
function returnCode(record: ReturnRecord): string {
  switch (record.channel) {
    case "desk":
      return record.counterCode;
    case "box":
      return record.binCode;
    default:
      return rejectReturn(record); // オブジェクト全体を渡す
  }
}
const desk: ReturnRecord = { channel: "desk", counterCode: "D2" };
const box: ReturnRecord = { channel: "box", binCode: "B5" };
console.log(returnCode(desk)); // => D2
console.log(returnCode(box)); // => B5
```

参考資料は[サバイバルTypeScriptの「判別可能なユニオン型」](https://typescriptbook.jp/reference/values-types-variables/discriminated-union)、[TypeScript Handbook の「Narrowing」](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)、[サバイバルTypeScriptの「never型」](https://typescriptbook.jp/reference/statements/never)、[サバイバルTypeScriptの「switch文」](https://typescriptbook.jp/reference/statements/switch)、[MDN の「JSON.stringify()」](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify)です。説明とコード例は教材用に作成しています。

<!-- ノート: desk の側では counterCode を、box の側では binCode を読めます。どちらも扱ったので default の record は never です。新しい種類を足すと、その記録全体の型が default に残ります。 -->

---

<!-- _class: summary -->
# まとめ

共通のプロパティで型を分け、default ではオブジェクト全体を never 型の引数に渡します。

<!-- ノート: 共通のプロパティで型を分け、default ではオブジェクト全体を never 型の引数に渡します。 -->
