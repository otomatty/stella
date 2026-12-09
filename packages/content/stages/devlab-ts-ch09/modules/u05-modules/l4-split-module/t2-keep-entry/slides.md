---
id: 5-4-2
title: 定義を移しても公開口を保つ
takeaway: "定義を別のファイルへ移し、元のファイルには再公開だけを書くと、使う側の読み込み先を変えずに済みます。"
introduces: []
requires: [再エクスポート, 型の再エクスポート, デフォルトエクスポート]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-export-20261209, SRC-mdn-js-modules-guide-20261209, SRC-mdn-js-import-20261209]
---

<!-- _class: lead -->
# 5-4-2 定義を移しても公開口を保つ

<!-- ノート: 予約の規則、表示、一覧処理を別々に直せるようにしたい。 -->

---

# やりたいこと

予約の規則、表示、一覧処理を別々に直せるようにしたい。すでに使っている画面からは、今までと同じ名前で呼びたい。

<!-- ノート: 定義を役割ごとに移しても、使う画面の読み込み先をどう保てばよいでしょうか。 -->

---

# 覚えること

定義を別のファイルへ移し、元のファイルには再公開だけを書くと、使う側の読み込み先を変えずに済みます。

<!-- ノート: 定義を別のファイルへ移し、元のファイルには再公開だけを書くと、使う側の読み込み先を変えずに済みます。 -->

---

# 移した定義 booking-slots.ts

```ts
import { MAX_PER_DAY } from "./booking-rules";
import captionForSlot from "./booking-caption";

export type BookingSlot = { roomCode: string };

export function bookingCaptions(slots: BookingSlot[]) {
  const first = slots.slice(0, MAX_PER_DAY);
  return first.map((slot) => captionForSlot(slot.roomCode));
}
```

<!-- ノート: 規則と表示は、定義したファイルから直接読み込みます。 -->

---

# 元の公開口 booking-entry.ts

```ts
export { MAX_PER_DAY } from "./booking-rules";
export { default as captionForSlot } from "./booking-caption";
export { bookingCaptions } from "./booking-slots";
export type { BookingSlot } from "./booking-slots";
```

<!-- ノート: 再公開だけを書くと、使う側の読み込み先を変えずに済みます。 -->

---

<!-- _class: summary -->
# まとめ

定義を別のファイルへ移し、元のファイルには再公開だけを書くと、使う側の読み込み先を変えずに済みます。

<!-- ノート: 定義を別のファイルへ移し、元のファイルには再公開だけを書くと、使う側の読み込み先を変えずに済みます。 -->
