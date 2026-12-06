---
sourceRefs: [SRC-typescriptbook-functions-type-guard-functions, SRC-typescriptlang-handbook-narrowing-20261130, SRC-typescriptlang-release-notes-5-5-20261205, SRC-mdn-js-typeof, SRC-mdn-js-comparison-20261119, SRC-mdn-js-return-20261119, SRC-mdn-js-logical-and-20261119]
id: 9-2-3
title: 確認できた値だけを返す
takeaway: "型ガードの判定が true なら元の値を返し、false なら null を返せます。"
introduces: []
requires: [型述語, 型ガード関数]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 9-2-3 確認できた値だけを返す

<!-- ノート: 町の図書室で、受取窓口のデータを案内表示に渡します。 -->

---

# 形が確認できなければ案内を保留する

受け取った窓口のデータを、そのまま案内表示に渡したい場面です。
項目が足りない場合は窓口を表示しません。

<!-- ノート: 窓口名と準備状況の両方がそろっていれば、受け取ったオブジェクトを使います。そろわなければ、使える窓口がないことを伝えます。 -->

---

# 覚えること

型ガードの判定が true なら元の値を返し、false なら null を返せます。

<!-- ノート: 型ガードの判定が true なら元の値を返し、false なら null を返せます。 -->

---

# 確認できたオブジェクトをそのまま返す

```ts
type Pickup = { pickupDesk: string; ready: boolean };
function isPickup(input: unknown): input is Pickup {
  return (
    typeof input === "object" && input !== null &&
    "pickupDesk" in input && typeof input.pickupDesk === "string" &&
    "ready" in input && typeof input.ready === "boolean"
  );
}
function pickDesk(input: unknown): Pickup | null {
  return isPickup(input) ? input : null; // true の側は Pickup
}
const desk = { pickupDesk: "東口", ready: true };
console.log(pickDesk(desk) === desk); // => true
console.log(pickDesk({})); // => null
```

<!-- ノート: 型ガードの結果が true なら、三項演算子の疑問符の右側を選びます。input は Pickup に絞られているので、受け取ったオブジェクトをそのまま返せます。false ならコロンの右側の null を返します。 -->

---

# 確認できた値と欠けた値を見分ける

| 呼び出し | 結果 |
| --- | --- |
| `pickDesk(desk)` | 元のオブジェクト |
| `pickDesk({})` | `null` |

戻り値の型は `Pickup | null` です。使う側では、`null` を除いてから窓口名を読みます。

参考資料は[サバイバルTypeScriptの「型ガード関数」](https://typescriptbook.jp/reference/functions/type-guard-functions)、[TypeScript Handbookの「Narrowing」](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)、[TypeScript 5.5の「Inferred Type Predicates」](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-5.html#inferred-type-predicates)です。説明とコード例は教材用に作成しています。

<!-- ノート: 文字列に特定の文字が含まれるかなど、型の中の一部だけを通す条件もあります。その場合は、先に文字列か確かめ、そのあとで内容を判定します。文字が含まれない場合にも、値の型は文字列のままです。 -->

---

<!-- _class: summary -->
# まとめ

型ガードの判定が true なら元の値を返し、false なら null を返せます。

<!-- ノート: 型ガードの判定が true なら元の値を返し、false なら null を返せます。 -->
