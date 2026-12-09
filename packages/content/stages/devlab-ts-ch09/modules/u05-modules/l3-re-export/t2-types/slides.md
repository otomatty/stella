---
id: 5-3-2
title: 型を公開口から渡す
takeaway: "型は export type { 名前 } from で公開口から渡せます。値と一緒なら export { type 名前, 値の名前 } from と書きます。"
introduces: [型の再エクスポート]
requires: [再エクスポート, export type, import type]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-export-20261209, SRC-typescript-compiler-diagnostics-6-0-2-20261203, SRC-mdn-js-modules-guide-20261209, SRC-mdn-js-import-20261209]
---

<!-- _class: lead -->
# 5-3-2 型を公開口から渡す

<!-- ノート: 予約画面から使う値と同じ公開口で、予約枠の形も使えるようにしたい。 -->

---

# やりたいこと

予約画面から使う値と同じ公開口で、予約枠の形も使えるようにしたい。

<!-- ノート: 型だけを定義元から公開口へ渡すにはどう書けばよいでしょうか。 -->

---

# 覚えること

型は export type { 名前 } from で公開口から渡せます。値と一緒なら export { type 名前, 値の名前 } from と書きます。

<!-- ノート: 型は export type { 名前 } from で公開口から渡せます。値と一緒なら export { type 名前, 値の名前 } from と書きます。 -->

---

# 公開口 booking-entry.ts

```ts
export type { BookingSlot } from "./booking-types";
```

<!-- ノート: 型だけを、定義元から公開口へ渡します。 -->

---

# 使う側 booking-view.ts

```ts
import type { BookingSlot } from "./booking-entry";

const slot: BookingSlot = { roomCode: "A1" };
console.log(slot.roomCode);
// A1
```

<!-- ノート: 公開口から、型だけを読み込んで使います。 -->

---

<!-- _class: summary -->
# まとめ

型は export type { 名前 } from で公開口から渡せます。値と一緒なら export { type 名前, 値の名前 } from と書きます。

<!-- ノート: 型は export type { 名前 } from で公開口から渡せます。値と一緒なら export { type 名前, 値の名前 } from と書きます。 -->
