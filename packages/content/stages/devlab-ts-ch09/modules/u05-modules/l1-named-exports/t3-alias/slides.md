---
id: 5-1-3
title: 公開名や読み込むときの名前を変える
takeaway: "as を使うと、公開するときの名前と、読み込んだ側で使う名前を、それぞれ変えられます。"
introduces: [as, 別名]
requires: [エクスポートリスト, 名前付きエクスポート]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-modules-guide-20261209, SRC-mdn-js-import-20261209, SRC-typescriptbook-import-export-require]
---

<!-- _class: lead -->
# 5-1-3 公開名や読み込むときの名前を変える

<!-- ノート: 内部の名を保ったまま予約向けの名前で公開し、使う画面では画面に合う名前で読みたい。 -->

---

# やりたいこと

内部の名を保ったまま予約向けの名前で公開し、使う画面では画面に合う名前で読みたい。

<!-- ノート: 同じ値に付く名前を、ファイルの境目でどう変えればよいでしょうか。 -->

---

# 覚えること

as を使うと、公開するときの名前と、読み込んだ側で使う名前を、それぞれ変えられます。

<!-- ノート: as を使うと、公開するときの名前と、読み込んだ側で使う名前を、それぞれ変えられます。 -->

---

# 公開する側 room-rules.ts

```ts
const internalCapacity = 6;

export { internalCapacity as reservedSeats };
```

<!-- ノート: 内部の名前を保ったまま、別の名前で公開します。 -->

---

# 使う側 booking-view.ts

```ts
import { reservedSeats as seatsForBooking } from "./room-rules";

console.log(seatsForBooking);
// 6
```

<!-- ノート: 読み込む側でも、as で画面に合う名前に付け替えられます。 -->

---

<!-- _class: summary -->
# まとめ

as を使うと、公開するときの名前と、読み込んだ側で使う名前を、それぞれ変えられます。

<!-- ノート: as を使うと、公開するときの名前と、読み込んだ側で使う名前を、それぞれ変えられます。 -->
