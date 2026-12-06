---
sourceRefs: [SRC-typescriptbook-functions-void-type, SRC-mdn-js-array-entries-20261204, SRC-typescriptlang-handbook-functions-20261205, SRC-typescriptbook-functions-callback-functions, SRC-typescriptbook-statements-for-of, SRC-typescriptbook-values-types-variables-string]
id: 7-1-4
title: 結果を受け取らずに呼ぶ
takeaway: "戻り値を使わない処理は void のコールバック関数で受け取り、必要な値を引数に渡して呼びます。"
introduces: []
requires: [関数型, コールバック関数]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 7-1-4 結果を受け取らずに呼ぶ

<!-- ノート: 町の図書室で、棚札を置き場所の番号と一緒に出力します。 -->

---

# 棚札の置き場所も伝える

棚札の配列には「文庫」と「郷土」が入っています。印刷するときは、どの位置の札かも担当者に伝えます。

<!-- ノート: 同じ位置と棚札の組を、印刷にも画面表示にも渡せる形にします。 -->

---

# 覚えること

戻り値を使わない処理は void のコールバック関数で受け取り、必要な値を引数に渡して呼びます。

`entries()` から `[位置, 値]` の組を取り出し、関数型に書いた順に渡します。

<!-- ノート: コールバック関数の型が void なら、呼び出す側はその結果を使いません。この例では、渡された関数の中で表示します。 -->

---

# 位置と棚札を渡して出力する

```ts
function labels(
  codes: readonly string[],
  writeLabel: (slot: number, code: string) => void,
): void {
  for (const [slot, code] of codes.entries()) {
    writeLabel(slot, code); // 位置、棚札の順で渡す
  }
}
const codes = ["文庫", "郷土"];
const show = (slot: number, code: string): void => {
  console.log(`${slot}:${code}`);
};
labels(codes, show); // => 0:文庫 / 1:郷土（各1行）
```

<!-- ノート: entries の最初の組は 0 と文庫です。writeLabel に渡すと、実際に出力するのは引数で受け取った show です。 -->

---

# 結果を使う処理では戻り値の型を選ぶ

| やりたいこと | コールバック関数の戻り値の型 | 呼び出したあと |
| --- | --- | --- |
| 位置と棚札を出力する | `void` | 結果を受け取らずに次の札へ進む |
| 条件に合う棚札の件数を出す | `boolean` | 真なら 0 から始めた件数を 1 増やす |

`labels(codes, show)` は「0:文庫」「1:郷土」を順に表示します。

参考資料は[サバイバルTypeScript: 引数と戻り値の型、void (void-type)](https://typescriptbook.jp/reference/functions/void-type)、[Array.prototype.entries()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/entries)、[TypeScript Handbook: More on Functions](https://www.typescriptlang.org/docs/handbook/2/functions.html)、[サバイバルTypeScript: コールバック関数 (callback-functions)](https://typescriptbook.jp/reference/functions/callback-functions)です。説明とコード例は教材用に作成しています。

<!-- ノート: 件数が必要なら、一つ前の例と同じように if の条件で判定を呼びます。真のたびに件数を増やし、全ての棚札を読んだあとで件数を返します。 -->

---

<!-- _class: summary -->
# まとめ

戻り値を使わない処理は void のコールバック関数で受け取り、必要な値を引数に渡して呼びます。

<!-- ノート: 戻り値を使わない処理は void のコールバック関数で受け取り、必要な値を引数に渡して呼びます。 -->
