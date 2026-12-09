---
title: 定義を移す 確認クイズ
sourceRefs: [SRC-mdn-js-export-20261209, SRC-mdn-js-import-20261209, SRC-mdn-js-modules-guide-20261209]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 表示される文字列はどれですか？
<!-- kind: single; skills: devlab-ts-ch09; topic: t1-namespace -->

```ts
// room-rules.ts
export const FLOOR_LABEL = "西棟";

// booking-entry.ts
export * as roomRules from "./room-rules";

// booking-view.ts
import { roomRules } from "./booking-entry";
console.log(roomRules.FLOOR_LABEL);
```

- A. エラーになる。roomRules の中の値は選べない
- B. undefined
- C. 西棟

<details>
<summary>解答</summary>

**C** — `export * as` は、元のファイルの公開をまとめて `roomRules` として渡します。ドットで選ぶと `FLOOR_LABEL` が届きます。

</details>

### Q2. 使う側を変えずに済ませる直し方はどれですか？
<!-- kind: single; skills: devlab-ts-ch09; topic: t2-keep-entry -->

```ts
// booking-entry.ts
export { seatsPerRow } from "./room-rules";

// booking-view.ts
import { seatsPerRow } from "./booking-entry";

// room-rules.ts を rules/room-rules.ts へ移した
```

- A. booking-entry.ts の読み込み先だけを、移した場所に直す
- B. booking-view.ts の読み込み先を、移した場所に直す
- C. どちらのファイルも、読み込み先を直す

<details>
<summary>解答</summary>

**A** — 使う側が読み込む先は、公開口のままで済みます。再公開の `from` だけを直せば、使う側は変わりません。

</details>
