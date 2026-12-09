---
sourceRefs: [SRC-mdn-js-promise-resolve-20261208, SRC-mdn-js-promise-reject-20261208, SRC-mdn-api-window-set-timeout-20261209]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. この約束はどんな結果になりますか？
<!-- kind: single; skills: devlab-ts-ch08; topic: t1-resolve-reject -->

```ts
const slip = Promise.resolve(new Error("貸出中です"));
```

- A. 成功し、値として Error が届く
- B. 失敗し、理由として Error が届く
- C. 成功し、値として文字列が届く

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
