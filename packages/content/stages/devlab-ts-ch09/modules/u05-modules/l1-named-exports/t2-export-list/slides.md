---
id: 5-1-2
title: 公開する名前を末尾にまとめる
takeaway: "宣言はそのまま書き、ファイルの最後で export { 名前 } とまとめると、その名前だけを公開できます。"
introduces: [エクスポートリスト]
requires: [モジュール, 名前付きエクスポート, 相対パス]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-typescriptbook-import-export-require, SRC-mdn-js-export-20261209, SRC-mdn-js-modules-guide-20261209, SRC-typescript-compiler-diagnostics-6-0-2-20261203]
---

<!-- _class: lead -->
# 5-1-2 公開する名前を末尾にまとめる

<!-- ノート: ファイルの最後を見れば、外から使える項目が分かるようにしたい。 -->

---

# やりたいこと

ファイルの最後を見れば、外から使える項目が分かるようにしたい。

<!-- ノート: 定義した名前を一か所で選んで公開するにはどう書けばよいでしょうか。 -->

---

# 覚えること

宣言はそのまま書き、ファイルの最後で export { 名前 } とまとめると、その名前だけを公開できます。

<!-- ノート: 宣言はそのまま書き、ファイルの最後で export { 名前 } とまとめると、その名前だけを公開できます。 -->

---

# 公開する側 room-seats.ts

```ts
const morningSeats = 6;
const eveningSeats = 10;
const holdSeats = 2;

export { morningSeats, eveningSeats };
```

<!-- ノート: 最後のリストに書いた名前だけが公開されます。 -->

---

# 使う側 booking-total.ts

```ts
import { morningSeats, eveningSeats } from "./room-seats";

console.log(morningSeats + eveningSeats);
// 16
```

<!-- ノート: 読み込む形は、宣言に export を付けた場合と同じです。 -->

---

<!-- _class: summary -->
# まとめ

宣言はそのまま書き、ファイルの最後で export { 名前 } とまとめると、その名前だけを公開できます。

<!-- ノート: 宣言はそのまま書き、ファイルの最後で export { 名前 } とまとめると、その名前だけを公開できます。 -->
