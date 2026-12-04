---
sourceRefs: [SRC-mdn-js-array-isarray-20261204, SRC-typescriptbook-statements-control-flow-analysis-and-type-guard, SRC-typescriptlang-handbook-narrowing-20261130, SRC-mdn-js-date, SRC-mdn-js-typeof, SRC-mdn-js-comparison-20261119, SRC-mdn-js-return-20261119]
id: 6-1-2
title: 個別の種類を先に拾う
takeaway: "null や配列を別の種類に分けたいときは、個別に調べてから残った値に typeof を使います。"
introduces: []
requires: [unknown, Array.isArray, instanceof・Error.message]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 6-1-2 個別の種類を先に拾う

<!-- ノート: 図書室の読取端末から来た値を種類ごとに分けます。 -->

---

# 端末の記録を種類ごとに並べる

図書室の端末からは、棚コード、棚コードの一覧、未読取を表す `null` が届きます。形ごとに記録を分けたい場面です。

<!-- ノート: 記録を見返す人が、未読取と棚コードの一覧を区別できるようにします。 -->

---

# 覚えること

null や配列を別の種類に分けたいときは、個別に調べてから残った値に typeof を使います。

<!-- ノート: typeof null と typeof に配列を渡した結果はどちらも object です。別々に記録するなら、先にそれぞれの条件を書きます。 -->

---

# null と配列に名前を付ける

```ts
function scanKind(value: unknown): string {
  if (value === null) {
    return "null";
  }
  if (Array.isArray(value)) {
    return "array";
  }
  return typeof value; // 残った値の種類を返す
}
const codes = ["B7"];
console.log(scanKind(null)); // => null
console.log(scanKind(codes)); // => array
console.log(scanKind("B7")); // => string
```

<!-- ノート: null なら最初の return、配列なら二つ目の return で終わります。棚コードの B7 はどちらにも当てはまらず、最後の typeof で string になります。 -->

---

# 日付の記録も個別に確かめる

```ts
const readAt = "2026-10-08T09:00:00Z";
const scanDay = new Date(readAt);
console.log(typeof scanDay); // => object
console.log(scanDay instanceof Date); // => true
```

日付を別に扱う場合は、残りを `typeof` で分類する前に `instanceof Date` で確認します。ここでは有効な日時を使います。

参考資料は[MDN の「Array.isArray()」](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/isArray)、[サバイバルTypeScriptの「制御フロー分析と型ガードによる型の絞り込み」](https://typescriptbook.jp/reference/statements/control-flow-analysis-and-type-guard)、[TypeScript Handbook の「Narrowing」](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)、[MDN の「Date」](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/Date)です。説明とコード例は教材用に作成しています。

<!-- ノート: この日付の typeof は object です。第 5 単元で Error に使った instanceof は、Date の確認にも使えます。 -->

---

<!-- _class: summary -->
# まとめ

null や配列を別の種類に分けたいときは、個別に調べてから残った値に typeof を使います。

<!-- ノート: null や配列を別の種類に分けたいときは、個別に調べてから残った値に typeof を使います。 -->
