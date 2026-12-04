---
sourceRefs: [SRC-typescriptbook-statements-exception, SRC-mdn-js-json-parse-20261204, SRC-typescriptbook-statements-for-of, SRC-mdn-js-array-entries-20261204, SRC-mdn-js-array-push, SRC-typescriptbook-builtin-api-error, SRC-mdn-js-try-catch-20261204, SRC-mdn-js-comparison-20261119, SRC-mdn-js-return-20261119]
id: 5-4-1
title: 1 件失敗しても次の記録を読む
takeaway: "貸出記録を読む try・catch はループの内側に置き、失敗を控えて次の記録へ進みます。"
introduces: []
requires: [try・catch, JSON.parse, entries, instanceof・Error.message]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 5-4-1 1 件失敗しても次の記録を読む

<!-- ノート: 図書室に届いた貸出記録を、1 件ずつ読みます。 -->

---

# 途中に読めない記録が混ざっている

貸出記録は 1 件ずつ JSON の文字列で届きます。
読めない記録の位置を残し、残りの記録も調べます。

<!-- ノート: 2 件目を読めなかった場合でも、3 件目を確認できるようにします。 -->

---

# 覚えること

貸出記録を読む try・catch はループの内側に置き、失敗を控えて次の記録へ進みます。

<!-- ノート: for-of の内側で、その回の読み取りを try に入れます。catch を終えると、ループは次の回へ進めます。 -->

---

# 失敗した記録の番号だけを控える

```ts
function missedLoans(rows: readonly string[]): number[] {
  const missed: number[] = [];
  for (const [index, text] of rows.entries()) {
    try {
      JSON.parse(text);
    } catch {
      missed.push(index + 1); // 先頭の記録を 1 件目と数える
    }
  }
  return missed;
}
const rows = ["[]", "{", "[]"];
console.log(missedLoans(rows)); // => [2]
```

<!-- ノート: entries で添字と文字列を受け取ります。失敗した回だけ、添字に 1 を足した番号を配列に残します。配列の長さを読めば、失敗した件数も分かります。 -->

---

# 失敗が続いてもその先まで調べる

| 呼び出し | rows の中身 | 結果 |
| --- | --- | --- |
| `missedLoans(rows)` | `["[]", "{", "[]"]` | `[2]` |
| `missedLoans(rows)` | `["{", "[", "[]"]` | `[1, 2]` |
| `missedLoans(rows)` | `["{", "[]", "["]` | `[1, 3]` |

ループ全体を外側の `try` で囲むと、最初の例外でループを抜けて `catch` に進みます。

参考資料は[サバイバルTypeScript: 例外処理](https://typescriptbook.jp/reference/statements/exception)、[for文と for-of文](https://typescriptbook.jp/reference/statements/for-of)、[MDN: JSON.parse()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse)です。説明とコード例は教材用に作成しています。

<!-- ノート: 1 件目と 3 件目が読めない組では両方の位置を控えます。元のメッセージを残したい場合は、各回の catch で受け取った値を instanceof Error で確認してから読み取れます。 -->

---

<!-- _class: summary -->
# まとめ

貸出記録を読む try・catch はループの内側に置き、失敗を控えて次の記録へ進みます。

<!-- ノート: 貸出記録を読む try・catch はループの内側に置き、失敗を控えて次の記録へ進みます。 -->
