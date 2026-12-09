---
title: 重複のない集まりを作る 確認クイズ
sourceRefs: [SRC-typescriptbook-builtin-api-set, SRC-mdn-js-set-size-20261209, SRC-mdn-js-array-sort-20261203, SRC-mdn-js-set-has-20261209, SRC-mdn-js-set-add-20261209, SRC-mdn-js-set-delete-20261209]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 最後の行では何が記録されますか？
<!-- kind: single; skills: devlab-ts-ch09; topic: t1-create -->

```ts
const seats = ["A1", "A2", "A1", "A3"];
const distinct = new Set<string>(seats);
console.log(distinct.size < seats.length);
```

- A. 3 という数
- B. true
- C. false

<details>
<summary>解答</summary>

**B** — 配列は 4 件、Set は重複を除いた 3 件です。Set の件数のほうが少ないので、比べた結果は `true` になります。

</details>

### Q2. 最後の行では何が記録されますか？
<!-- kind: single; skills: devlab-ts-ch09; topic: t2-to-array -->

```ts
const rooms = [3, 12, 3, 1];
const distinct = [...new Set(rooms)];
console.log(distinct.sort((x, y) => x - y));
```

- A. [1, 3, 12]
- B. [3, 12, 1]
- C. [1, 3, 3, 12]

<details>
<summary>解答</summary>

**A** — Set で重複が除かれ、配列に戻してから小さい順に並べ替えます。B は並べ替える前の順、C は重複が残った並びです。

</details>

### Q3. 最後の行では何が記録されますか？
<!-- kind: single; skills: devlab-ts-ch09; topic: t3-copy-edit -->

```ts
const base = new Set<string>(["画面"]);
const draft = new Set(base);
draft.add("机");
console.log(base.size, draft.size);
```

- A. 1 と 1
- B. 2 と 2
- C. 1 と 2

<details>
<summary>解答</summary>

**C** — `draft` は `base` をコピーした別の Set です。`draft` にだけ机を足すので、`base` は 1 件のままで、`draft` は 2 件になります。

</details>
