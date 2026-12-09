---
sourceRefs: [SRC-typescriptbook-asynchronous-await, SRC-mdn-js-array-map-20261203, SRC-mdn-js-promise-all-20261209, SRC-mdn-js-promise-all-settled-20261209, SRC-mdn-js-array-slice-20261203]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 二段目で使う番号は何ですか？
<!-- kind: single; skills: devlab-ts-ch08; topic: t1-two-stage -->

```ts
const loans = await Promise.resolve([{ id: 21 }, { id: 18 }]);
function remarkLabel(loanId: number): Promise<string> {
  return Promise.resolve(`書き込み${loanId}`);
}
const notes = await Promise.all(loans.map((loan) => remarkLabel(loan.id)));
console.log(notes);
```

- A. `["書き込み0", "書き込み1"]`
- B. `["書き込み21", "書き込み18"]`
- C. `["書き込み18", "書き込み21"]`

<details>
<summary>解答</summary>

**B** — 一段目で取った貸出の番号を一件ずつ渡します。二段目の結果は渡した順に並びます。

</details>

### Q2. どの人の組が成功しますか？
<!-- kind: single; skills: devlab-ts-ch08; topic: t2-per-id -->

```ts
const groups = await Promise.allSettled([
  Promise.all([Promise.resolve("会員6"), Promise.resolve(2)]),
  Promise.all([Promise.resolve("会員8"), Promise.reject(new Error("貸出なし"))]),
]);
console.log(groups.map((group) => group.status));
```

- A. `["fulfilled", "fulfilled"]`
- B. `["rejected", "fulfilled"]`
- C. `["fulfilled", "rejected"]`

<details>
<summary>解答</summary>

**C** — 会員8の貸出が失敗したので、会員8の組は失敗です。外側には両方の組の結果が残ります。

</details>

### Q3. 取り寄せを始める時点はどれですか？
<!-- kind: single; skills: devlab-ts-ch08; topic: t3-in-order-batches -->

```ts
async function readMember(id: number): Promise<string> {
  console.log(`開始 ${id}`);
  return `会員${id}`;
}
const ids = [6, 4, 2];
for (let i = 0; i < ids.length; i += 2) {
  const group = ids.slice(i, i + 2);
  console.log(await Promise.all(group.map((id) => readMember(id))));
}
```

- A. 6 と 4 を始め、二人がそろってから 2 を始める
- B. 6 を始め、一人ずつ待って 4 と 2 を始める
- C. 6 と 4 を始め、そろう前に 2 も始める

<details>
<summary>解答</summary>

**A** — 一区切りの取得をすべて始めてから待ちます。そろって初めて次の区切りに進みます。

</details>
