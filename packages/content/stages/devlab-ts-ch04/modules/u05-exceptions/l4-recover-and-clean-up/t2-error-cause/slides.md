---
sourceRefs: [SRC-mdn-js-error-cause-20261204, SRC-typescriptbook-statements-exception, SRC-mdn-js-json-parse-20261204, SRC-typescriptbook-statements-unknown, SRC-typescriptbook-builtin-api-error, SRC-typescriptlang-handbook-narrowing-20261130, SRC-mdn-js-try-catch-20261204, SRC-mdn-js-error-message-20261204, SRC-mdn-js-return-20261119]
id: 5-4-2
title: 元の例外を残して伝える
takeaway: "案内用の Error を作るときに cause を渡すと、読み取りで受け取った元の例外を残せます。"
introduces: [Error.cause]
requires: [try・catch, JSON.parse, unknown, instanceof・Error.message]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 5-4-2 元の例外を残して伝える

<!-- ノート: 棚一覧を開けないときの案内に、調査できるよう元の例外を残します。 -->

---

# 窓口の案内と調査に使う情報が要る

棚一覧を読み込めないとき、窓口には「棚を読めない」と伝えます。
原因を調べるときには、読み取りで起きた例外も使います。

<!-- ノート: 呼び出し元で案内を表示し、別に元の例外の種類を確かめられる形にします。 -->

---

# 覚えること

案内用の Error を作るときに cause を渡すと、読み取りで受け取った元の例外を残せます。

<!-- ノート: new Error の第 2 引数に { cause: error } を渡します。新しい Error の cause から同じ値を読めます。 -->

---

# 読み取りの結果か、原因付きの例外を伝える

```ts
function loadShelf(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch (error) {
    throw new Error("棚を読めない", { cause: error });
  }
}
const text = "[\"北1\"]";
console.log(loadShelf(text)); // => ["北1"]
```

<!-- ノート: 読めたときは棚一覧を返します。この関数は一覧の中身を検証しないので、戻り値の型は unknown です。 -->

---

# 案内と原因を呼び出し元で確かめる

```ts
function loadShelf(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch (error) {
    throw new Error("棚を読めない", { cause: error });
  }
}
try {
  loadShelf("[");
} catch (error) {
  if (error instanceof Error && error.cause instanceof SyntaxError) {
    console.log(error.message); // => 棚を読めない
  }
}
```

参考資料は[MDN: Error.cause](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error/cause)、[JSON.parse()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse)、[サバイバルTypeScript: unknown型](https://typescriptbook.jp/reference/statements/unknown)です。説明とコード例は教材用に作成しています。

<!-- ノート: 外側の catch では、新しい Error を受け取ります。cause に入る値の種類は決まっていないため、この例では元の値が SyntaxError かを instanceof で確かめます。 -->

---

<!-- _class: summary -->
# まとめ

案内用の Error を作るときに cause を渡すと、読み取りで受け取った元の例外を残せます。

<!-- ノート: 案内用の Error を作るときに cause を渡すと、読み取りで受け取った元の例外を残せます。 -->
