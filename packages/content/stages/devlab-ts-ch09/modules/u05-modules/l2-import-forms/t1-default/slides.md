---
id: 5-2-1
title: ファイルの既定の公開を受け取る
takeaway: "export default で公開した一つは、使う側で波かっこなしの import に好きな名前を付けて受け取れます。"
introduces: [デフォルトエクスポート]
requires: [名前付きエクスポート, 相対パス, 別名]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-typescriptbook-import-export-require, SRC-mdn-js-modules-guide-20261209, SRC-mdn-js-import-20261209, SRC-mdn-js-export-20261209]
---

<!-- _class: lead -->
# 5-2-1 ファイルの既定の公開を受け取る

<!-- ノート: 見出しを作る専用ファイルから、そのファイルの主な処理を使いたい。 -->

---

# やりたいこと

見出しを作る専用ファイルから、そのファイルの主な処理を使いたい。

<!-- ノート: ファイルの既定の 1 つを手元の名前で受け取るには、どう書けばよいでしょうか。 -->

---

# 覚えること

export default で公開した一つは、使う側で波かっこなしの import に好きな名前を付けて受け取れます。

<!-- ノート: export default で公開した一つは、使う側で波かっこなしの import に好きな名前を付けて受け取れます。 -->

---

# 公開する側 booking-heading.ts

```ts
function bookingHeading(roomCode: string) {
  return `${roomCode}の予約`;
}

export default bookingHeading;
```

<!-- ノート: 最後に export default で、既定の一つを公開します。 -->

---

# 使う側 booking-list.ts

```ts
import headingForBooking from "./booking-heading";

console.log(headingForBooking("A1"));
// A1の予約
```

<!-- ノート: 波かっこを付けずに、好きな名前で受け取ります。 -->

---

<!-- _class: summary -->
# まとめ

export default で公開した一つは、使う側で波かっこなしの import に好きな名前を付けて受け取れます。

<!-- ノート: export default で公開した一つは、使う側で波かっこなしの import に好きな名前を付けて受け取れます。 -->
