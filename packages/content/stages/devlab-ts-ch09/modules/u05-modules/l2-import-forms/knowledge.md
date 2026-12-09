---
title: デフォルトと型の読み込み 確認クイズ
sourceRefs: [SRC-typescriptbook-import-export-require, SRC-mdn-js-modules-guide-20261209, SRC-mdn-js-import-20261209, SRC-mdn-js-export-20261209, SRC-typescript-compiler-diagnostics-6-0-2-20261203]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 表示される値はどれですか？
<!-- kind: single; skills: devlab-ts-ch09; topic: t1-default -->

```ts
// booking-heading.ts
export default function bookingHeading(roomCode: string) {
  return `${roomCode}の予約`;
}

// booking-view.ts
import heading from "./booking-heading";
console.log(heading("A1"));
```

- A. エラーになる。公開側と同じ bookingHeading の名前が要る
- B. A1の予約
- C. エラーになる。波かっこで囲む必要がある

<details>
<summary>解答</summary>

**B** — デフォルトエクスポートは、読み込む側が好きな名前で受け取れます。波かっこは付けません。

</details>

### Q2. 表示される文字列はどれですか？
<!-- kind: single; skills: devlab-ts-ch09; topic: t2-namespace -->

```ts
// room-rules.ts
export const FLOOR_LABEL = "東棟";
export function seatsPerRow() {
  return 6;
}

// booking-view.ts
import * as rules from "./room-rules";
console.log(`${rules.FLOOR_LABEL}: 1列${rules.seatsPerRow()}席`);
```

- A. 東棟: 1列6席
- B. エラーになる。rules の中に FLOOR_LABEL が無い
- C. undefined: 1列6席

<details>
<summary>解答</summary>

**A** — `import * as` は、公開されている名前をまとめて `rules` に入れます。ドットで選べば、それぞれの値を使えます。

</details>

### Q3. この読み込みで起きることはどれですか？
<!-- kind: single; skills: devlab-ts-ch09; topic: t3-types -->

```ts
// booking-types.ts
export type BookingSlot = { roomCode: string };
export const FIRST_SLOT: BookingSlot = { roomCode: "A1" };

// booking-view.ts
import type { BookingSlot, FIRST_SLOT } from "./booking-types";
console.log(FIRST_SLOT.roomCode);
```

- A. 問題なく動き、「A1」と表示される
- B. BookingSlot を型として使えず、エラーになる
- C. FIRST_SLOT を値として使えず、エラーになる

<details>
<summary>解答</summary>

**C** — `import type` で読み込んだ名前は、型としてだけ使えます。`FIRST_SLOT` は値なので、普通の `import` で読み込みます。

</details>
