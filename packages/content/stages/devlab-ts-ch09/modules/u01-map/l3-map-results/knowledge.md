---
sourceRefs: [SRC-typescriptbook-builtin-api-map, SRC-mdn-js-map-20261209, SRC-mdn-js-spread-syntax-20261209, SRC-mdn-js-array-map-20261203, SRC-mdn-js-array-sort-20261203, SRC-mdn-js-map-has-20261209, SRC-mdn-js-map-set-20261209]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 定員を足した表を作ると、元の表はどうなりますか？
<!-- kind: single; skills: devlab-ts-ch09; topic: t1-transform -->

```ts
const seatsByRoom = new Map<string, number>([["A1", 6], ["B2", 10]]);
const more = new Map(
  [...seatsByRoom].map(([room, seats]): [string, number] => [room, seats + 2]),
);
console.log(more.get("B2"), seatsByRoom.get("B2"));
```

- A. 12 10 と表示する
- B. 12 12 と表示する
- C. 10 12 と表示する

<details>
<summary>解答</summary>

**A** — 新しい表の B2 は 12 になります。元の表は作り直した組の影響を受けないので 10 のままです。

</details>

### Q2. 定員の小さい順に並べると、同点の順はどうなりますか？
<!-- kind: single; skills: devlab-ts-ch09; topic: t2-rank -->

```ts
const seatsByRoom = new Map<string, number>([["A1", 6], ["B2", 10], ["C3", 6]]);
const ordered = [...seatsByRoom].sort((a, b) => a[1] - b[1]);
console.log(ordered.map((entry) => entry[0]).join(","));
```

- A. C3,A1,B2 と表示する
- B. A1,C3,B2 と表示する
- C. A1,B2,C3 と表示する

<details>
<summary>解答</summary>

**B** — 定員が同じ A1 と C3 は比較が 0 なので、元の順のまま A1 が先です。

</details>

### Q3. 条件を付けて書くと、どの位置が残りますか？
<!-- kind: single; skills: devlab-ts-ch09; topic: t3-update-conditionally -->

```ts
const firstIndex = new Map<string, number>();
["B2", "A1", "B2"].forEach((room, index) => {
  if (!firstIndex.has(room)) firstIndex.set(room, index);
});
console.log(firstIndex.get("B2"), firstIndex.get("A1"));
```

- A. 2 1 と表示する
- B. 0 1 と表示する
- C. 0 undefined と表示する

<details>
<summary>解答</summary>

**B** — B2 は最初の 0 だけが残ります。2 回目はすでにあるので書きません。

</details>
