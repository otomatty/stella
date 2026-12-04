---
sourceRefs: [SRC-typescriptbook-statements-never, SRC-typescriptbook-functions-void-type, SRC-typescriptbook-statements-exception, SRC-mdn-js-try-catch-20261204, SRC-mdn-js-return-20261119, SRC-typescriptlang-handbook-narrowing-20261130, SRC-mdn-js-error-message-20261204, SRC-mdn-js-comparison-20261119, SRC-typescriptbook-statements-if-else, SRC-typescriptbook-functions-function-declaration, SRC-typescriptlang-tsconfig-use-unknown-in-catch-variables-20261204]
id: 7-1-1
title: 呼び出し元へ値を返さない関数を書く
takeaway: "必ず例外を投げて呼び出し元へ戻らない関数には、戻り値の型に never を書けます。"
introduces: [never]
requires: [void, try・catch, instanceof・Error.message]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 7-1-1 呼び出し元へ値を返さない関数を書く

<!-- ノート: 図書室で蔵書の読取りを途中で止める関数を書きます。 -->

---

# 読めない蔵書データを途中で止める

蔵書の読取り中に、処理を続けられないことがあります。その理由を、呼び出し元の例外処理で表示します。

<!-- ノート: 途中で止める関数を作り、呼び出しのあとの行が実行されるかを確かめます。 -->

---

# 覚えること

必ず例外を投げて呼び出し元へ戻らない関数には、戻り値の型に never を書けます。

<!-- ノート: never は値を持たない型です。必ず例外を投げる関数は正常に戻る経路がないので、戻り値の型に never を書けます。 -->

---

# 読取りを中断して理由を表示する

```ts
function stopCatalogRead(): never {
  throw new Error("読取停止"); // 呼び出し元へ正常には戻らない
}
try {
  stopCatalogRead();
} catch (error) {
  if (error instanceof Error) {
    console.log(error.message); // => 読取停止
  }
}
```

<!-- ノート: stopCatalogRead が Error を投げるので、呼び出しの次へは進まず catch に移ります。catch で Error を確認し、読取停止と表示します。 -->

---

# void の呼び出しは続きに戻れる

```ts
function checkShelfCode(code: string): void {
  if (code === "") {
    throw new Error("棚札なし");
  }
}
checkShelfCode("R8");
console.log("読取続行"); // => 読取続行
```

参考資料は[サバイバルTypeScriptの「never型」](https://typescriptbook.jp/reference/statements/never)、[サバイバルTypeScriptの「void型」](https://typescriptbook.jp/reference/functions/void-type)、[サバイバルTypeScriptの「例外処理」](https://typescriptbook.jp/reference/statements/exception)です。説明とコード例は教材用に作成しています。

<!-- ノート: void と書いた検証では、R8 が条件を通ると呼び出し元へ戻ります。never と書いた stopCatalogRead は、関数の終わりまで正常に進む経路があると型検査で止まります。 -->

---

<!-- _class: summary -->
# まとめ

必ず例外を投げて呼び出し元へ戻らない関数には、戻り値の型に never を書けます。

<!-- ノート: 必ず例外を投げて呼び出し元へ戻らない関数には、戻り値の型に never を書けます。 -->
