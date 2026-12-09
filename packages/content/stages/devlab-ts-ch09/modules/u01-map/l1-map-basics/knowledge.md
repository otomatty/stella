---
sourceRefs: [SRC-typescriptbook-builtin-api-map, SRC-mdn-js-map-20261209, SRC-mdn-js-map-constructor-20261209, SRC-mdn-js-map-size-20261209, SRC-mdn-js-map-get-20261209, SRC-mdn-js-map-has-20261209, SRC-mdn-js-map-set-20261209, SRC-mdn-js-map-delete-20261209]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 何部屋分が入っていますか？
<!-- kind: single; skills: devlab-ts-ch09; topic: t1-create -->

```ts
const seatsByRoom = new Map<string, number>([["A1", 6], ["B2", 6]]);
console.log(seatsByRoom.size);
```

- A. 1 と表示する
- B. 2 と表示する
- C. 12 と表示する

<details>
<summary>解答</summary>

**B** — size は組の件数です。定員が同じでもキーが 2 つあるので 2 です。

</details>

### Q2. 未登録の部屋を調べると、どう表示されますか？
<!-- kind: single; skills: devlab-ts-ch09; topic: t2-lookup -->

```ts
const seatsByRoom = new Map<string, number>([["A1", 6]]);
console.log(seatsByRoom.get("B2") ?? -1, seatsByRoom.has("B2"));
```

- A. -1 false が出る
- B. undefined false が出る
- C. -1 true が出る

<details>
<summary>解答</summary>

**A** — B2 は未登録なので get は undefined で、?? によって -1 になります。has は登録の有無なので false です。

</details>

### Q3. 複製から消したあと、件数はいくつですか？
<!-- kind: single; skills: devlab-ts-ch09; topic: t3-copy-edit -->

```ts
const base = new Map<string, number>([["A1", 6], ["B2", 10]]);
const draft = new Map(base);
draft.delete("A1");
console.log(base.size, draft.size);
```

- A. 1 1 と表示する
- B. 2 1 と表示する
- C. 2 2 と表示する

<details>
<summary>解答</summary>

**B** — delete で消えるのは複製 draft だけです。元の base は 2 件のままです。

</details>
