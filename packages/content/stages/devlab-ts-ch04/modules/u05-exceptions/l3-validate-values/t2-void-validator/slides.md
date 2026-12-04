---
sourceRefs: [SRC-typescriptbook-functions-void-type, SRC-typescriptbook-statements-exception, SRC-typescriptbook-builtin-api-error, SRC-mdn-js-trim-20261119, SRC-mdn-js-comparison-20261119, SRC-mdn-js-try-catch-20261204]
id: 5-3-2
title: 値を返さない検証を書く
takeaway: "通ったときに値を使わない棚札の確認は、戻り値の型を void と書きます。"
introduces: [void]
requires: [try・catch]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 5-3-2 値を返さない検証を書く

<!-- ノート: 棚札を印刷する前に、札の表記を確認します。 -->

---

# 印刷の前に棚札を確かめる

棚札に文字があれば印刷に進みます。
文字が空白だけなら、印刷の前に処理を止めます。

<!-- ノート: この関数に任せるのは棚札の確認です。印刷の案内を出すのは呼び出し元です。 -->

---

# 覚えること

通ったときに値を使わない棚札の確認は、戻り値の型を void と書きます。

<!-- ノート: 関数の引数の丸かっこの後ろに : void と書きます。この例では末尾まで進むと戻り値を使わず、呼び出した行の次に進みます。 -->

---

# 条件を満たせば呼び出し元の次の行へ進む

```ts
function checkShelfTag(label: string): void {
  if (label.trim() === "") {
    throw new Error("棚札なし");
  }
} // 値を返さずに終える
checkShelfTag("南3");
console.log("印刷へ"); // => 印刷へ
```

<!-- ノート: trim で前後の空白を除いた文字列を調べます。南3 は空文字列にならないので、確認のあとで印刷の案内を出せます。 -->

---

# 確認に失敗したらその理由を伝える

```ts
function checkShelfTag(label: string): void {
  if (label.trim() === "") {
    throw new Error("棚札なし"); // 空の棚札を止める
  }
}
try {
  checkShelfTag("  ");
  console.log("印刷へ");
} catch {
  console.log("要確認"); // => 要確認
}
```
条件が複数あるときは、条件ごとに `if` を書き、失敗した理由を `Error` のメッセージに入れます。

参考資料は[サバイバルTypeScript: 戻り値がない関数とvoid型](https://typescriptbook.jp/reference/functions/void-type)、[例外処理](https://typescriptbook.jp/reference/statements/exception)、[MDN: String.prototype.trim()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim#return_value)です。説明とコード例は教材用に作成しています。

<!-- ノート: 空白だけの札は、trim の結果が空文字列です。Error が投げられ、印刷へという表示を通らず catch に進みます。 -->

---

<!-- _class: summary -->
# まとめ

通ったときに値を使わない棚札の確認は、戻り値の型を void と書きます。

<!-- ノート: 通ったときに値を使わない棚札の確認は、戻り値の型を void と書きます。 -->
