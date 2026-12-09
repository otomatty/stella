---
id: 4-1-3
title: async の中の throw で、失敗を包み直し、不正な値を失敗にする
takeaway: "async 関数では、不正な値も元の失敗を包み直したものも throw で失敗として渡せます。"
introduces: []
requires: [async, await, Promise, catch, return await]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-async-function-20261209, SRC-mdn-js-error-cause-20261204, SRC-mdn-js-number-20261119, SRC-typescriptbook-statements-exception, SRC-mdn-js-await-20261209, SRC-mdn-js-try-catch-20261204, SRC-mdn-js-error-message-20261204, SRC-typescriptbook-asynchronous-await, SRC-mdn-js-instanceof-20261204]
---

<!-- _class: lead -->
# 4-1-3 async の中の throw で、失敗を包み直し、不正な値を失敗にする

<!-- ノート: 取り寄せた冊数の文字が、0 以上の整数として読めなければ、その取り寄せを失敗として扱いたい。 -->

---

# やりたいこと

取り寄せた冊数の文字が、0 以上の整数として読めなければ、その取り寄せを失敗として扱いたい。失敗を受け止めたあと、どの手続きで失敗したかの文を足して、上の処理に知らせたい。

<!-- ノート: `async` 関数の中で失敗を投げるには、また、元の失敗を残したまま別の文を足して投げ直すには、どう書けばよいでしょうか。 -->

---

# 覚えること

async 関数では、不正な値も元の失敗を包み直したものも throw で失敗として渡せます。

<!-- ノート: async 関数では、不正な値も元の失敗を包み直したものも throw で失敗として渡せます。 -->

---

# 不正な冊数を失敗にする

```ts
async function readSlip(): Promise<string> {
  return "-2";
}

async function readCopies(): Promise<number> {
  const text = await readSlip();
  const copies = Number(text);
  if (text.trim() === "" || !Number.isInteger(copies) || copies < 0) {
    throw new Error("冊数ではありません");
  }
  return copies;
}
```

<!-- ノート: マイナスの冊数は返さず、例外を投げます。 -->

---

# 元の失敗を残して文を足す

```ts
async function checkShipment(): Promise<number> {
  try {
    return await readCopies();
  } catch (error) {
    const message = error instanceof Error ? error.message : "不明なエラー";
    throw new Error(`取り寄せ処理: ${message}`, { cause: error });
  }
}

try {
  await readCopies();
} catch (error) {
  if (error instanceof Error) console.log(error.message);
  // 冊数ではありません
}
try {
  await checkShipment();
} catch (error) {
  if (error instanceof Error && error.cause instanceof Error) {
    console.log(error.message); // 取り寄せ処理: 冊数ではありません
    console.log(error.cause.message); // 冊数ではありません
  }
}
```

前のページの関数を先に置いて実行します。

<!-- ノート: 外側の文と元の文が別々に読めます。 -->

---

<!-- _class: summary -->
# まとめ

async 関数では、不正な値も元の失敗を包み直したものも throw で失敗として渡せます。

<!-- ノート: async 関数では、不正な値も元の失敗を包み直したものも throw で失敗として渡せます。 -->
