---
title: 所属を判断に使う 確認クイズ
sourceRefs: [SRC-mdn-js-array-every-20261209, SRC-mdn-js-array-some-20261209, SRC-mdn-js-set-has-20261209, SRC-mdn-js-set-add-20261209, SRC-mdn-js-continue-20261204]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 最後の行では何が記録されますか？
<!-- kind: single; skills: devlab-ts-ch09; topic: t1-all-or-any -->

```ts
const room = new Set<string>(["画面", "机"]);
const empty: string[] = [];
const all = empty.every((code) => room.has(code));
const any = empty.some((code) => room.has(code));
console.log(all, any);
```

- A. false と false
- B. true と true
- C. true と false

<details>
<summary>解答</summary>

**C** — 空の配列では、外れる要素が無いので `every` は `true` です。一つも要素が無いので `some` は `false` です。

</details>

### Q2. 最後の行では何が記録されますか？
<!-- kind: single; skills: devlab-ts-ch09; topic: t2-seen -->

```ts
const visited = new Set<string>();
const picked: string[] = [];
for (const code of ["R1", "R2", "R1", "R2"]) {
  if (visited.has(code)) continue;
  visited.add(code);
  picked.push(code);
}
console.log(picked.length);
```

- A. 4
- B. 2
- C. 1

<details>
<summary>解答</summary>

**B** — R1 と R2 は初めて出たときだけ記録して選びます。3 件目と 4 件目は記録にあるので飛ばされ、選ばれるのは 2 件です。

</details>
