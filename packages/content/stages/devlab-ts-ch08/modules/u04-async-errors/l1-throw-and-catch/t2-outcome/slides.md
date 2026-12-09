---
id: 4-1-2
title: 成功と失敗を値で返す
takeaway: "成功と失敗の値に ok を付けて返すと、受け取った側で中身を分けて使えます。"
introduces: []
requires: [async, await, Promise, catch]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-typescriptbook-asynchronous-async, SRC-mdn-js-async-function-20261209, SRC-typescriptbook-statements-control-flow-analysis-and-type-guard, SRC-mdn-js-await-20261209, SRC-mdn-js-try-catch-20261204, SRC-mdn-js-instanceof-20261204, SRC-mdn-js-error-message-20261204]
---

<!-- _class: lead -->
# 4-1-2 成功と失敗を値で返す

<!-- ノート: 貸出の手続きの結果を、例外を投げずに、成功か失敗かを持った 1 つの値として渡したい。 -->

---

# やりたいこと

貸出の手続きの結果を、例外を投げずに、成功か失敗かを持った 1 つの値として渡したい。

<!-- ノート: 失敗を例外ではなく値として返すには、どう書けばよいでしょうか。 -->

---

# 覚えること

成功と失敗の値に ok を付けて返すと、受け取った側で中身を分けて使えます。

<!-- ノート: 成功と失敗の値に ok を付けて返すと、受け取った側で中身を分けて使えます。 -->

---

# 二つの形を持つ貸出の結果

```ts
type Outcome<T> =
  | { ok: true; value: T }
  | { ok: false; message: string };

async function issueLoan(available: boolean): Promise<string> {
  if (!available) throw new Error("貸出中");
  return "貸出票21";
}
```

<!-- ノート: 成功の値と失敗の文で、オーケーの値を変えます。 -->

---

# 貸出の結果を作って使う

```ts
async function loanOutcome(available: boolean): Promise<Outcome<string>> {
  try {
    return { ok: true, value: await issueLoan(available) };
  } catch (error) {
    const message = error instanceof Error ? error.message : "不明なエラー";
    return { ok: false, message };
  }
}

for (const available of [true, false]) {
  const outcome = await loanOutcome(available);
  if (outcome.ok) {
    console.log(outcome.value); // 貸出票21
  } else {
    console.log(outcome.message); // 貸出中
  }
}
```

<!-- ノート: 受け取った側は、オーケーの値で取り出す項目を選びます。 -->

---

<!-- _class: summary -->
# まとめ

成功と失敗の値に ok を付けて返すと、受け取った側で中身を分けて使えます。

<!-- ノート: 成功と失敗の値に ok を付けて返すと、受け取った側で中身を分けて使えます。 -->
