---
sourceRefs: [SRC-typescriptbook-values-types-variables-bigint, SRC-mdn-js-bigint-constructor-20261204, SRC-typescriptbook-values-types-variables-number, SRC-typescriptbook-statements-exception, SRC-mdn-js-comparison-20261119, SRC-mdn-js-number-20261119, SRC-mdn-js-try-catch-20261204, SRC-mdn-js-return-20261119, SRC-mdn-js-number-max-safe-integer-20261204, SRC-mdn-js-number-issafeinteger-20261204]
id: 5-3-1
title: 長い整数の文字列を変換する
takeaway: "資料番号の文字列は BigInt に直接渡し、変換できないときは catch で受けます。"
introduces: [BigInt]
requires: [try・catch]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 5-3-1 長い整数の文字列を変換する

<!-- ノート: 町の図書室の資料番号を、文字列から整数に変換します。 -->

---

# 資料番号には長いものもある

古い台帳から届く資料番号は文字列です。
長い番号も末尾の 1 桁まで保ち、読めない番号は別に扱います。

<!-- ノート: たとえば「9007199254740993」のような整数を、桁を保ったまま読み取りたいとします。 -->

---

# 覚えること

資料番号の文字列は BigInt に直接渡し、変換できないときは catch で受けます。

<!-- ノート: BigInt は bigint 型の値を作る関数です。先に number にすると、この長い資料番号は丸められます。 -->

---

# 元の文字列を整数に変える

```ts
function archiveId(text: string): bigint | null {
  try {
    return BigInt(text); // 文字列から直接変換
  } catch {
    return null;
  }
}
const label = "9007199254740993";
console.log(archiveId(label) === 9007199254740993n); // => true
console.log(archiveId("804")); // => 804n
```

<!-- ノート: 長い入力は、末尾が 3 の bigint リテラルと一致します。804 を渡したときの結果の n も bigint の値を表します。 -->

---

# 整数に変換できないときは null を返す

```ts
function archiveId(text: string): bigint | null {
  try {
    return BigInt(text);
  } catch {
    return null; // 変換時の例外を受ける
  }
}
console.log(archiveId("8.5")); // => null
```

参考資料は[サバイバルTypeScript: bigint型](https://typescriptbook.jp/reference/values-types-variables/bigint)、[MDN: BigInt()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt/BigInt)です。説明とコード例は教材用に作成しています。

<!-- ノート: この小数の文字列を BigInt に渡すと SyntaxError が出ます。例外の値を使わないので、catch に変数を書かず null を返します。 -->

---

<!-- _class: summary -->
# まとめ

資料番号の文字列は BigInt に直接渡し、変換できないときは catch で受けます。

<!-- ノート: 資料番号の文字列は BigInt に直接渡し、変換できないときは catch で受けます。 -->
