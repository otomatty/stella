---
sourceRefs: [SRC-mdn-js-promise-resolve-20261208, SRC-mdn-js-promise-reject-20261208, SRC-mdn-api-window-set-timeout-20261209]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 貸出中を表す Error は、どちらに渡りますか？
<!-- kind: single; skills: devlab-ts-ch08; topic: t1-resolve-reject -->

```ts
const slip = Promise.resolve(new Error("貸出中です"));
slip.then(
  () => console.log("成功"),
  () => console.log("失敗"),
);
```

- A. 「成功」と表示する
- B. 「失敗」と表示する
- C. 何も表示せず終わる

<details>
<summary>解答</summary>

**A** — `Promise.resolve` はここでは `Error` を成功の値として包みます。失敗の理由として包むには `Promise.reject` に渡します。

</details>

### Q2. 返却の記録は、どの順で出ますか？
<!-- kind: single; skills: devlab-ts-ch08; topic: t2-new-promise -->

```ts
console.log("受付");
setTimeout(() => console.log("返却"), 300);
console.log("次へ");
```

- A. 受付、返却、次へ
- B. 返却、受付、次へ
- C. 受付、次へ、返却

<details>
<summary>解答</summary>

**C** — 返却を約 0.3 秒後に予約し、続けて「次へ」を記録します。その後で予約した関数が動きます。

</details>
