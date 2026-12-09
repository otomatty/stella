---
id: 5-3-1
title: 元の値を公開口から渡す
takeaway: "export { 名前 } from で、定義し直さずに別のファイルから同じ値を公開でき、as や default as も使えます。"
introduces: [再エクスポート]
requires: [名前付きエクスポート, 別名, デフォルトエクスポート]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-export-20261209, SRC-mdn-js-modules-guide-20261209, SRC-mdn-js-import-20261209]
---

<!-- _class: lead -->
# 5-3-1 元の値を公開口から渡す

<!-- ノート: 予約画面用の公開口から、別ファイルで定義した関数を使えるようにしたい。 -->

---

# やりたいこと

予約画面用の公開口から、別ファイルで定義した関数を使えるようにしたい。

<!-- ノート: 定義を書き直さずに、別のファイルから同じ値を公開するにはどう書けばよいでしょうか。 -->

---

# 覚えること

export { 名前 } from で、定義し直さずに別のファイルから同じ値を公開でき、as や default as も使えます。

<!-- ノート: export { 名前 } from で、定義し直さずに別のファイルから同じ値を公開でき、as や default as も使えます。 -->

---

# 公開口 booking-entry.ts

```ts
export { seatsPerRow as seatsInRow } from "./room-rules";
export { default as bookingHeading } from "./booking-heading";
```

<!-- ノート: 定義を書き直さず、元のファイルの値をそのまま公開します。 -->

---

# 使う側 booking-view.ts

```ts
import {
  seatsInRow,
  bookingHeading,
} from "./booking-entry";
import { seatsPerRow } from "./room-rules";
console.log(seatsInRow());
console.log(seatsInRow === seatsPerRow);
console.log(bookingHeading("A1"));
// 6
// true
// A1の予約
```

<!-- ノート: 公開口の名前で呼んでも、元の関数と同じ値です。 -->

---

<!-- _class: summary -->
# まとめ

export { 名前 } from で、定義し直さずに別のファイルから同じ値を公開でき、as や default as も使えます。

<!-- ノート: export { 名前 } from で、定義し直さずに別のファイルから同じ値を公開でき、as や default as も使えます。 -->
