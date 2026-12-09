---
sourceRefs: [SRC-mdn-js-await-20261209, SRC-mdn-js-try-catch-20261204, SRC-mdn-js-for-of-20261209, SRC-mdn-js-promise-reject-20261208, SRC-mdn-js-promise-resolve-20261208]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 実行するとどの行の文字が出ますか？
<!-- kind: single; skills: devlab-ts-ch08; topic: t1-try-catch -->

```ts
const reservedTitle = (): Promise<string> =>
  Promise.reject(new Error("未入荷"));

async function printLabel(): Promise<void> {
  try {
    const title = await reservedTitle();
    console.log("題名", title);
  } catch {
    console.log("確認中");
  }
}
printLabel();
```

- A. 「題名」の行だけ
- B. 「確認中」の行だけ
- C. 「題名」と「確認中」の両方

<details>
<summary>解答</summary>

**B** — 取り寄せの失敗で `await` の行から `catch` に移るので、「確認中」の行だけを通ります。

</details>

### Q2. 最初に開いている棚の番号は、どれですか？
<!-- kind: single; skills: devlab-ts-ch08; topic: t2-loop-try-catch -->

```ts
const openShelf = (id: number): Promise<number> =>
  id === 1 ? Promise.reject(new Error("閉鎖中")) : Promise.resolve(id);

async function firstOpenShelf(): Promise<number> {
  for (const id of [1, 4, 7]) {
    try {
      return await openShelf(id);
    } catch {
      continue;
    }
  }
  return 0;
}
firstOpenShelf().then(console.log);
```

- A. 番号 `0`
- B. 番号 `4`
- C. 番号 `7`

<details>
<summary>解答</summary>

**B** — 棚 1 だけ失敗します。その周の `catch` を通って棚 4 に進み、成功した時点で 4 を返します。

</details>
