---
id: 4-1-2
title: 種類を確かめ、扱える例外だけ拾う
takeaway: "catch の中で種類を確かめ、扱える失敗だけ処理して、それ以外は投げ直します。"
introduces: [SyntaxError]
requires: [TypeError]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-json-parse-20261204, SRC-mdn-js-syntaxerror-20261204, SRC-mdn-js-try-catch-20261204, SRC-mdn-js-error-name-20261204, SRC-typescriptbook-statements-exception, SRC-typescriptbook-object-oriented-class-instanceof-operator, SRC-mdn-js-rangeerror-20261204]
---

<!-- _class: lead -->
# 4-1-2 種類を確かめ、扱える例外だけ拾う

<!-- ノート: 予約票の文字が読めないときは入力をやり直してもらい、別の故障は外へ知らせたい。 -->

---

# 読めない票と別の故障

予約票の文字が読めないときは入力をやり直してもらい、別の故障は処理の外へ知らせたい。

<!-- ノート: 受け取った失敗が、ここで扱える種類かどうかをどう見分ければよいでしょうか。 -->

---

# 覚えること

catch の中で種類を確かめ、扱える失敗だけ処理して、それ以外は投げ直します。

<!-- ノート: catch の中で種類を確かめ、扱える失敗だけ処理して、それ以外は投げ直します。 -->

---

# 壊れた票は SyntaxError

```ts
const slip = "{";
try {
  JSON.parse(slip);
} catch (failure) {
  if (failure instanceof Error) console.log(failure.name); // SyntaxError
}
```

`JSON.parse` は読めない文字に `SyntaxError` を投げます。`name` で種類の名前を確かめられます。

<!-- ノート: 壊れた票は、SyntaxError です。 -->

---

# 拾う失敗を絞って投げ直す

```ts
function readSlip(read: () => string): unknown {
  try {
    return JSON.parse(read());
  } catch (failure) {
    if (failure instanceof SyntaxError) return null;
    throw failure;
  }
}
```

読めない票だけ `null` にし、それ以外の失敗は `throw failure` で外へ投げ直します。

<!-- ノート: 扱える失敗だけを拾います。 -->

---

<!-- _class: summary -->
# まとめ

catch の中で種類を確かめ、扱える失敗だけ処理して、それ以外は投げ直します。

<!-- ノート: catch の中で種類を確かめ、扱える失敗だけ処理して、それ以外は投げ直します。 -->
