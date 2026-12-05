---
sourceRefs: [SRC-typescriptbook-functions-type-guard-functions, SRC-typescriptlang-handbook-narrowing-20261130, SRC-typescriptbook-statements-unknown, SRC-mdn-js-typeof, SRC-typescriptbook-values-types-variables-boolean, SRC-mdn-js-logical-and-20261119, SRC-typescriptlang-release-notes-5-5-20261205, SRC-mdn-js-string-slice, SRC-mdn-js-comparison-20261119]
id: 9-1-4
title: 使える形かを関数で判定する
takeaway: "オブジェクトの型述語では、呼び出し側で使う項目があり、その値が必要な型かを確かめます。"
introduces: []
requires: [型述語, 型ガード関数]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 9-1-4 使える形かを関数で判定する

<!-- ノート: 町の図書室で、取り置きの受取窓口を受付端末に表示します。 -->

---

# 窓口のデータには二つの項目が要る

受取窓口のデータには、窓口名 `pickupDesk` と、準備できたかを示す `ready` が要ります。
受け取った値は `unknown` です。窓口名を読むまでに何を確認すればよいでしょうか。

<!-- ノート: 窓口名には文字列、ready には真偽値が必要です。項目の有無と型を順に確かめます。 -->

---

# 覚えること

オブジェクトの型述語では、呼び出し側で使う項目があり、その値が必要な型かを確かめます。

<!-- ノート: オブジェクトの型述語では、呼び出し側で使う項目があり、その値が必要な型かを確かめます。 -->

---

# 使える形と分かったら窓口名を読む

```ts
type Pickup = { pickupDesk: string; ready: boolean };
function isPickup(input: unknown): input is Pickup {
  return (
    typeof input === "object" && input !== null &&
    "pickupDesk" in input && typeof input.pickupDesk === "string" &&
    "ready" in input && typeof input.ready === "boolean"
  ); // 項目があることを確かめてから、その値を読む
}
function deskLabel(input: unknown): string {
  return isPickup(input) ? input.pickupDesk.slice(0, 6) : "窓口を確認";
}
const desk = { pickupDesk: "東口", ready: false };
console.log(deskLabel(desk)); // => 東口
console.log(deskLabel(null)); // => 窓口を確認
```

<!-- ノート: typeof null も object なので、in を使う前に null を除きます。ready は false でも真偽値です。最後まで確認できたときは、呼び出し側で Pickup の項目を読めます。 -->

---

# すでに型の候補が分かっている場合

| 候補の違い | 判定に使えること |
| --- | --- |
| 一方にだけ必須の `dueDays` がある | `"dueDays" in item` で項目の有無を調べる |
| `kind` が `"book"` と `"mag"` で異なる | `item.kind === "book"` で値を比べる |

`unknown` から調べるときは、項目があってもその値の型を確認します。

参考資料は[サバイバルTypeScriptの「型ガード関数」](https://typescriptbook.jp/reference/functions/type-guard-functions)、[TypeScript Handbookの「Narrowing」](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)です。説明とコード例は教材用に作成しています。

<!-- ノート: どちらかの型だと分かっていて、一方だけに必須の項目があれば、その項目があるかで分けられます。共通の項目に候補ごとに異なる決まった値が入る型なら、その値で分けられます。 -->

---

<!-- _class: summary -->
# まとめ

オブジェクトの型述語では、呼び出し側で使う項目があり、その値が必要な型かを確かめます。

<!-- ノート: オブジェクトの型述語では、呼び出し側で使う項目があり、その値が必要な型かを確かめます。 -->
