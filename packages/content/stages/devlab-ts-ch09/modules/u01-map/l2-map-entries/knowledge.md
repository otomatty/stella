---
sourceRefs: [SRC-typescriptbook-builtin-api-map, SRC-mdn-js-map-20261209, SRC-mdn-js-map-keys-20261209, SRC-mdn-js-map-set-20261209, SRC-mdn-js-map-get-20261209, SRC-mdn-js-object-from-entries-20261209, SRC-mdn-js-object-entries-20261203]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. キーを取り出すと、どの順に並びますか？
<!-- kind: single; skills: devlab-ts-ch09; topic: t1-iterate -->

```ts
const seatsByRoom = new Map<string, number>([["B2", 10], ["A1", 6]]);
console.log([...seatsByRoom.keys()].join(","));
```

- A. A1,B2 と表示する
- B. B2,A1 と表示する
- C. 10,6 と表示する

<details>
<summary>解答</summary>

**B** — keys は追加した順にキーを返します。並べ替えはしないので B2,A1 です。

</details>

### Q2. オブジェクトにすると、何が読めますか？
<!-- kind: single; skills: devlab-ts-ch09; topic: t2-object -->

```ts
const seatsByRoom = new Map<string, number>([["A1", 6], ["B2", 10], ["C3", 4]]);
const sheet = Object.fromEntries(seatsByRoom);
console.log(Object.keys(sheet).length, sheet.C3);
```

- A. 3 4 と表示する
- B. 3 undefined と表示する
- C. 1 4 と表示する

<details>
<summary>解答</summary>

**A** — 3 つの組が 3 つのプロパティになり、C3 のプロパティは 4 です。

</details>

### Q3. 集計したあとの値はどうなりますか？
<!-- kind: single; skills: devlab-ts-ch09; topic: t3-accumulate -->

```ts
const counts = new Map<string, number>();
for (const room of ["A1", "B2", "A1", "A1"]) {
  counts.set(room, (counts.get(room) ?? 0) + 1);
}
console.log(counts.get("A1"), counts.get("C3"));
```

- A. 3 0 と表示する
- B. 3 undefined と表示する
- C. 4 undefined と表示する

<details>
<summary>解答</summary>

**B** — A1 は 3 回なので 3 です。C3 は一度も set していないので get は undefined です。

</details>
