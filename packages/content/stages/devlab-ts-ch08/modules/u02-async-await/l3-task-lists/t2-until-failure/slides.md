---
id: 2-3-2
title: 失敗したらそこで止める
takeaway: "順に待つ途中で失敗したら break し、すでに成功した結果だけを返します。"
introduces: []
requires: [async, await, Promise, Promise.resolve, Promise.reject, then]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-try-catch-20261204, SRC-mdn-js-for-of-20261209, SRC-mdn-js-promise-resolve-20261208, SRC-mdn-js-promise-reject-20261208, SRC-mdn-js-promise-all-20261209, SRC-mdn-js-await-20261209]
---

<!-- _class: lead -->
# 2-3-2 失敗したらそこで止める

<!-- ノート: 手続きを順に進めて、途中で失敗したらそこで止め、ここまでに終えた分だけを記録したい。 -->

---

# やりたいこと

手続きを順に進めて、途中で失敗したらそこで止め、ここまでに終えた分だけを記録したい。

<!-- ノート: 失敗したところで止めて、それまでの結果を返すには、どう書けばよいでしょうか。 -->

---

# 覚えること

順に待つ途中で失敗したら break し、すでに成功した結果だけを返します。

<!-- ノート: 順に待つ途中で失敗したら break し、すでに成功した結果だけを返します。 -->

---

# 終わった分を配列に残す

```ts
const steps: (() => Promise<string>)[] = [
  () => Promise.resolve("取置き済み"),
  () => Promise.reject(new Error("印刷機の故障")),
  () => {
    console.log("発送を開始");
    return Promise.resolve("発送済み");
  },
];

async function completedSteps(): Promise<string[]> {
  const results: string[] = [];
  for (const step of steps) {
    try {
      results.push(await step());
    } catch {
      break;
    }
  }
  return results;
}
completedSteps().then(console.log); // ["取置き済み"]
```

<!-- ノート: 印刷で失敗したため、発送の開始は出力されません。 -->

---

<!-- _class: summary -->
# まとめ

順に待つ途中で失敗したら break し、すでに成功した結果だけを返します。

<!-- ノート: 順に待つ途中で失敗したら break し、すでに成功した結果だけを返します。 -->
