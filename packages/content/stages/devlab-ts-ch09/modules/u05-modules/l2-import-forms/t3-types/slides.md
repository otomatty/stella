---
id: 5-2-3
title: 型だけをファイル間で受け渡す
takeaway: "データの形は export type で公開し、使う側で import type で読み込めます。値と並べるなら import { type 名前 } とも書けます。"
introduces: [export type, import type]
requires: [名前付きエクスポート, 相対パス, 別名]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-typescriptbook-import-export-require, SRC-typescript-compiler-diagnostics-6-0-2-20261203, SRC-mdn-js-import-20261209]
---

<!-- _class: lead -->
# 5-2-3 型だけをファイル間で受け渡す

<!-- ノート: ファイルが違っても、予約枠の項目名と型をそろえたい。 -->

---

# やりたいこと

ファイルが違っても、予約枠の項目名と型をそろえたい。

<!-- ノート: データの形だけを別ファイルから使うには、どう書けばよいでしょうか。 -->

---

# 覚えること

データの形は export type で公開し、使う側で import type で読み込めます。値と並べるなら import { type 名前 } とも書けます。

<!-- ノート: データの形は export type で公開し、使う側で import type で読み込めます。値と並べるなら import { type 名前 } とも書けます。 -->

---

# 公開する側 booking-types.ts

```ts
export type BookingSlot = { roomCode: string };

export const FIRST_SLOT: BookingSlot = { roomCode: "A1" };
```

<!-- ノート: 型にも export を付けて公開します。 -->

---

# 使う側 booking-view.ts

```ts
import type { BookingSlot } from "./booking-types";

const slot: BookingSlot = { roomCode: "A1" };
console.log(slot.roomCode);
// A1
```

値を `import type` で読んで使うと TS1361 になります。

`'FIRST_SLOT' cannot be used as a value because it was imported using 'import type'.`

<!-- ノート: import type で、型だけを読み込みます。 -->

---

<!-- _class: summary -->
# まとめ

データの形は export type で公開し、使う側で import type で読み込めます。値と並べるなら import { type 名前 } とも書けます。

<!-- ノート: データの形は export type で公開し、使う側で import type で読み込めます。値と並べるなら import { type 名前 } とも書けます。 -->
