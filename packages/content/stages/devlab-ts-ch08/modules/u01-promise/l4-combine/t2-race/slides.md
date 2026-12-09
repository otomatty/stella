---
id: 1-4-2
title: いちばん早く決まったものを使う
takeaway: "Promise.race は、いちばん早く決まった約束の成功か失敗を受け取ります。"
introduces: [Promise.race]
requires: [Promise, new Promise, setTimeout, then, catch, Promise.all]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-promise-race-20261209]
---

<!-- _class: lead -->
# 1-4-2 いちばん早く決まったものを使う

<!-- ノート: 2 つの分館に同じ本を問い合わせ、先に返事をくれたほうの答えを使いたい。 -->

---

# 先に来た返事

2 つの分館に同じ本を問い合わせ、先に返事をくれたほうの答えを使いたい。

<!-- ノート: 最初に決まった結果だけを使うには、どう書けばよいでしょうか。 -->

---

# 覚えること

Promise.race は、いちばん早く決まった約束の成功か失敗を受け取ります。

<!-- ノート: Promise.race は、いちばん早く決まった約束の成功か失敗を受け取ります。 -->

---

# 先に返事をした分館の回答を使う

```ts
function replyFrom(branch: string, ms: number): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(branch), ms);
  });
}

const started = Date.now();
const branchA = replyFrom("分館 A", 600);
const branchB = replyFrom("分館 B", 300);
Promise.race([branchA, branchB]).then((branch) => {
  console.log(branch, Date.now() - started);
  // 分館 B、約 0.3 秒
});
```

分館 A は約 0.6 秒、分館 B は約 0.3 秒で答えます。この例で先に受け取るのは「分館 B」です。

<!-- ノート: 配列に入れた順にかかわらず、先に返事をした分館が選ばれます。 -->

---

# 最初の返事が失敗だったら

```ts
function replyFrom(branch: string, ms: number): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(branch), ms);
  });
}

const started = Date.now();
const branchA = replyFrom("分館 A", 600);
const branchB = new Promise<string>((_resolve, reject) => {
  setTimeout(() => reject(new Error("貸出中")), 300);
});
Promise.race([branchA, branchB]).catch((reason: unknown) => {
  console.log(String(reason), Date.now() - started);
});
```

分館 B が先に断るため、約 0.3 秒で貸出中の理由を受け取ります。

<!-- ノート: 先に届いた失敗の理由が、そのまま結果になります。 -->

---

<!-- _class: summary -->
# まとめ

Promise.race は、いちばん早く決まった約束の成功か失敗を受け取ります。

<!-- ノート: Promise.race は、いちばん早く決まった約束の成功か失敗を受け取ります。 -->
