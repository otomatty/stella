---
title: 再公開 確認クイズ
sourceRefs: [SRC-mdn-js-export-20261209, SRC-mdn-js-modules-guide-20261209, SRC-mdn-js-import-20261209, SRC-typescript-compiler-diagnostics-6-0-2-20261203]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 読み込みで起きることはどれですか？
<!-- kind: single; skills: devlab-ts-ch09; topic: t1-values -->

```ts
// booking-entry.ts
export { seatsPerRow as seatsInRow } from "./room-rules";

// booking-view.ts
import { seatsPerRow } from "./booking-entry";
console.log(seatsPerRow());
```

- A. 問題なく動き、6 と表示される
- B. 公開口は seatsInRow だけを公開するので、エラーになる
- C. 公開口が名前を変えないので、エラーになる

<details>
<summary>解答</summary>

**B** — 公開口が公開するのは、`as` の後ろの `seatsInRow` だけです。元の名前 `seatsPerRow` は、公開口からは選べません。

</details>

### Q2. この代入で起きることはどれですか？
<!-- kind: single; skills: devlab-ts-ch09; topic: t2-types -->

```ts
// booking-entry.ts
export type { BookingSlot } from "./booking-types";

// booking-view.ts
import type { BookingSlot } from "./booking-entry";
const slot: BookingSlot = { roomCode: 101 };
```

- A. roomCode が string の型なので、エラーになる
- B. 公開口を通すと型が消えるので、エラーにならない
- C. import type を使っているので、型は確かめられない

<details>
<summary>解答</summary>

**A** — 公開口を通しても、`BookingSlot` の形は変わりません。`roomCode` は文字列の約束なので、数値の 101 はエラーです。

</details>
