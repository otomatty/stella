---
id: 5-1-1
title: 名前付きで公開した値を使う
takeaway: "export を付けた宣言は、import { 名前 } from で名前を選んで別のファイルから使えます。"
introduces: [モジュール, 名前付きエクスポート, 相対パス]
requires: []
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-typescriptbook-import-export-require, SRC-mdn-js-import-20261209, SRC-mdn-js-modules-guide-20261209, SRC-mdn-js-export-20261209]
---

<!-- _class: lead -->
# 5-1-1 名前付きで公開した値を使う

<!-- ノート: 予約の一覧と詳細の両方で、同じ棟の名前と座席の決まりを使いたい。 -->

---

# やりたいこと

予約の一覧と詳細の両方で、同じ棟の名前と座席の決まりを使いたい。

<!-- ノート: 別ファイルにある公開済みの値を、名前で選んで使うにはどう書けばよいでしょうか。 -->

---

# 覚えること

export を付けた宣言は、import { 名前 } from で名前を選んで別のファイルから使えます。

<!-- ノート: export を付けた宣言は、import { 名前 } from で名前を選んで別のファイルから使えます。 -->

---

# 公開する側 room-rules.ts

```ts
export const FLOOR_LABEL = "東棟";
export function seatsPerRow() { return 6; }
export const floorCount = () => 3;
export class RoomTag {
  readonly floor = FLOOR_LABEL;
}
```

<!-- ノート: 宣言の前に export を付けると、ほかのファイルから使えます。 -->

---

# 使う側 booking-view.ts

```ts
import { FLOOR_LABEL, seatsPerRow } from "./room-rules";

console.log(`${FLOOR_LABEL}: 1列${seatsPerRow()}席`);
// 東棟: 1列6席
```

<!-- ノート: 名前は公開した名前の中から選び、相対パスで元のファイルを指します。 -->

---

<!-- _class: summary -->
# まとめ

export を付けた宣言は、import { 名前 } from で名前を選んで別のファイルから使えます。

<!-- ノート: export を付けた宣言は、import { 名前 } from で名前を選んで別のファイルから使えます。 -->
