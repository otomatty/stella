---
id: 4-3-3
title: 時間切れで失敗にする
takeaway: "手続きと時間切れの約束を Promise.race に渡すと、先に決まった結果を受け取れます。"
introduces: []
requires: [await, Promise, new Promise, setTimeout, resolve, reject, Promise.race]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-promise-race-20261209, SRC-mdn-api-window-set-timeout-20261209, SRC-mdn-js-promise-constructor-20261209, SRC-mdn-js-await-20261209, SRC-mdn-api-window-clear-timeout-20261209]
---

<!-- _class: lead -->
# 4-3-3 時間切れで失敗にする

<!-- ノート: 取り寄せの返事が決まった時間までに来なければ、あきらめたい。 -->

---

# やりたいこと

取り寄せの返事が決まった時間までに来なければ、あきらめたい。

<!-- ノート: 待つ時間に上限を付けるには、どう書けばよいでしょうか。 -->

---

# 覚えること

手続きと時間切れの約束を Promise.race に渡すと、先に決まった結果を受け取れます。

<!-- ノート: 手続きと時間切れの約束を Promise.race に渡すと、先に決まった結果を受け取れます。 -->

---

# 時間切れで失敗する約束を作る

```ts
function pickupAfter(ms: number): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => resolve("取り寄せ票21"), ms);
  });
}

function timeoutAfter(ms: number): Promise<never> {
  return new Promise((_, reject) => {
    setTimeout(() => {
      reject(new Error("タイムアウトしました"));
    }, ms);
  });
}
```

<!-- ノート: 片方は取り寄せ票を返し、時間切れの方は失敗します。 -->

---

# 先に決まった方を待つ

```ts
function pickupBy(job: () => Promise<string>, ms: number) {
  return Promise.race([job(), timeoutAfter(ms)]);
}

const fastStart = Date.now();
console.log(await pickupBy(() => pickupAfter(0), 300)); // 取り寄せ票21
console.log(Date.now() - fastStart); // 300 ミリ秒より前

const slowStart = Date.now();
try {
  await pickupBy(() => pickupAfter(600), 300);
} catch (error) {
  if (error instanceof Error) console.log(error.message); // タイムアウトしました
  console.log(Date.now() - slowStart); // 約 0.3 秒
}
```

前のページの関数に続けて実行します。補足として、取り寄せが先に終わってもタイマーは残ります。止めるときに使う道具は clearTimeout です。

<!-- ノート: 早い返事なら票が届き、遅い返事なら時間切れを受けます。 -->

---

<!-- _class: summary -->
# まとめ

手続きと時間切れの約束を Promise.race に渡すと、先に決まった結果を受け取れます。

<!-- ノート: 手続きと時間切れの約束を Promise.race に渡すと、先に決まった結果を受け取れます。 -->
