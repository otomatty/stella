---
sourceRefs: [SRC-typescriptbook-statements-exception, SRC-mdn-js-logical-not-20261119, SRC-mdn-js-return-20261119, SRC-mdn-js-try-catch-20261204]
id: 5-1-3
title: 例外が出たときの処理を書く
takeaway: "蔵書の読み込みを try で囲み、例外が出たときは catch で予備の案内を返します。"
introduces: [try・catch]
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 5-1-3 例外が出たときの処理を書く

<!-- ノート: 町の図書室で、蔵書の読み込みが失敗しても案内を出します。 -->

---

# 蔵書の一覧が開けないことがある

端末は、蔵書を読み込んでから案内を表示します。
読み込めないときも、どこへ行けばよいかを伝えたい場面です。

<!-- ノート: 読み込みに成功した場合と失敗した場合で、案内を切り替えます。 -->

---

# 覚えること

蔵書の読み込みを try で囲み、例外が出たときは catch で予備の案内を返します。

`try` に失敗する可能性のある処理を書きます。
例外が投げられたら `catch` の中に移ります。

<!-- ノート: ここでは投げられた値を使いません。受け取り用の変数を省き、catch のすぐあとに波かっこを書きます。 -->

---

# 読み込めないときは窓口を案内する

```ts
function readCatalog(ready: boolean): string {
  if (!ready) {
    throw new Error("蔵書なし");
  }
  return "蔵書一覧";
}
function catalogGuide(ready: boolean): string {
  try {
    return readCatalog(ready); // 読めたらその結果を返す
  } catch {
    return "窓口へ";
  }
}
console.log(catalogGuide(false)); // => 窓口へ
```

<!-- ノート: false を渡した場合、readCatalog が例外を投げます。try の return は値を返さず、catch の return が窓口への案内を返します。 -->

---

# 読み込みの結果で行き先が決まる

| 呼び出し | 案内を返す場所 | 戻り値 |
| --- | --- | --- |
| `catalogGuide(true)` | `try` の中 | 蔵書一覧 |
| `catalogGuide(false)` | `catch` の中 | 窓口へ |

参考資料は[サバイバルTypeScript: 例外処理 (exception)](https://typescriptbook.jp/reference/statements/exception)です。説明とコード例は教材用に作成しています。

<!-- ノート: 読み込めた場合は try から蔵書一覧を返し、catch を実行せずに関数を終えます。 -->

---

<!-- _class: summary -->
# まとめ

蔵書の読み込みを try で囲み、例外が出たときは catch で予備の案内を返します。

<!-- ノート: 蔵書の読み込みを try で囲み、例外が出たときは catch で予備の案内を返します。 -->
