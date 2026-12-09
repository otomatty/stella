---
title: 名前付きで公開して使う 確認クイズ
sourceRefs: [SRC-typescriptbook-import-export-require, SRC-mdn-js-import-20261209, SRC-mdn-js-modules-guide-20261209, SRC-mdn-js-export-20261209, SRC-typescript-compiler-diagnostics-6-0-2-20261203]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 読み込みで起きることはどれですか？
<!-- kind: single; skills: devlab-ts-ch09; topic: t1-named-values -->

```ts
// room-rules.ts
const seatsPerRow = 6;
export const FLOOR_LABEL = "東棟";

// booking-view.ts
import { FLOOR_LABEL, seatsPerRow } from "./room-rules";
console.log(FLOOR_LABEL);
```

- A. 問題なく動き、「東棟」と表示される
- B. seatsPerRow は公開されていないので、読み込みがエラーになる
- C. FLOOR_LABEL の公開が足りないので、読み込みがエラーになる

<details>
<summary>解答</summary>

**B** — `export` が付いていない `seatsPerRow` は、ファイルの外から選べません。波かっこで選べるのは、公開した名前だけです。

</details>

### Q2. 表示される値はどれですか？
<!-- kind: single; skills: devlab-ts-ch09; topic: t2-export-list -->

```ts
// room-seats.ts
const morningSeats = 6;
const eveningSeats = 10;
export { eveningSeats };

// booking-view.ts
import { eveningSeats } from "./room-seats";
console.log(eveningSeats * 2);
```

- A. 12
- B. エラーになる
- C. 20

<details>
<summary>解答</summary>

**C** — 末尾のリストで公開した `eveningSeats` だけが届きます。値は 10 なので、2 倍の 20 が表示されます。

</details>

### Q3. 表示される値はどれですか？
<!-- kind: single; skills: devlab-ts-ch09; topic: t3-alias -->

```ts
// room-rules.ts
const internalCapacity = 6;
export { internalCapacity as reservedSeats };

// booking-view.ts
import { reservedSeats as seatsForBooking } from "./room-rules";
console.log(seatsForBooking + 1);
```

- A. 7
- B. エラーになる。internalCapacity の名前で読む必要がある
- C. 6

<details>
<summary>解答</summary>

**A** — 公開された名前は `reservedSeats` で、読み込む側では `seatsForBooking` と付け替えています。値は 6 なので、足して 7 になります。

</details>
