---
sourceRefs: [SRC-typescriptbook-values-types-variables-array-spread-syntax-for-array, SRC-mdn-js-closures-20261205, SRC-typescriptbook-values-types-variables-array-array-as-a-object, SRC-typescriptbook-values-types-variables-array-array-operations]
id: 8-2-4
title: 内部の配列のコピーを返す
takeaway: "読み出すたびに配列のコピーを返すと、受け取った配列の変更から元の記録を守れます。"
introduces: []
requires: [クロージャ]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 8-2-4 内部の配列のコピーを返す

<!-- ノート: 町の図書室で、今日整理した棚のコードを記録します。 -->

---

# 印刷する一覧にだけ印を足す

作業票の印刷用に一覧を取り出します。
作業票にだけ「控え」を足しても、今日の記録は棚のコードだけに保ちます。

<!-- ノート: 記録する処理では元の一覧に足し、印刷用の操作では受け取った一覧だけを変えます。 -->

---

# 覚えること

読み出すたびに配列のコピーを返すと、受け取った配列の変更から元の記録を守れます。

`[...todayShelfCodes]` は、同じ要素を持つ新しい配列を作ります。

<!-- ノート: ここで返すのは文字列の配列です。要素がオブジェクトの場合は、配列をコピーしても要素のオブジェクトは共有されます。 -->

---

# 印刷用の配列を作る

```ts
type ShelfLog = { record: (code: string) => void; forPrint: () => string[] };
function openShelfLog(): ShelfLog {
  const todayShelfCodes: string[] = [];
  return {
    record: (code) => {
      todayShelfCodes.push(code);
    },
    forPrint: () => [...todayShelfCodes], // 配列を作り直す
  };
}
```

<!-- ノート: record は内部の配列に棚のコードを足します。forPrint は呼ばれるたびに新しい配列を作ります。 -->

---

# 外の配列を変えたあとの記録を確かめる

```ts
const log = openShelfLog();
log.record("C3");
const sheet = log.forPrint();
sheet.push("控え");
const recorded = log.forPrint();
console.log(sheet.join(",")); // => C3,控え
console.log(recorded.join(",")); // => C3
```

前の例に続けて実行します。印刷用の一覧に「控え」を足したあとも、今日の記録は C3 だけです。

参考資料は[サバイバルTypeScript「配列のスプレッド構文」](https://typescriptbook.jp/reference/values-types-variables/array/spread-syntax-for-array)、[MDN「Closures」](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures)です。説明とコード例は教材用に作成しています。

<!-- ノート: forPrint が内部の配列をそのまま返す形だと、sheet と内部の変数は同じ配列を指します。この例では読み出しのたびに別の配列を作ります。 -->

---

<!-- _class: summary -->
# まとめ

読み出すたびに配列のコピーを返すと、受け取った配列の変更から元の記録を守れます。

<!-- ノート: 読み出すたびに配列のコピーを返すと、受け取った配列の変更から元の記録を守れます。 -->
