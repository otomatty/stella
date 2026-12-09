---
id: 5-4-1
title: まとまりを一つの名前で再公開する
takeaway: "export * as 名前 from で、別のファイルの公開をまとまりのまま再公開でき、使う側は名前付きで受け取れます。"
introduces: [export * as]
requires: [名前空間, 再エクスポート, import * as]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-export-20261209, SRC-mdn-js-import-20261209, SRC-mdn-js-modules-guide-20261209]
---

<!-- _class: lead -->
# 5-4-1 まとまりを一つの名前で再公開する

<!-- ノート: 予約画面の公開口から、部屋の決まりのまとまりを一つの名前で使えるようにしたい。 -->

---

# やりたいこと

予約画面の公開口から、部屋の決まりのまとまりを一つの名前で使えるようにしたい。

<!-- ノート: 別ファイルで公開されている一式を、そのまままとまりで渡すにはどう書けばよいでしょうか。 -->

---

# 覚えること

export * as 名前 from で、別のファイルの公開をまとまりのまま再公開でき、使う側は名前付きで受け取れます。

<!-- ノート: export * as 名前 from で、別のファイルの公開をまとまりのまま再公開でき、使う側は名前付きで受け取れます。 -->

---

# 公開口 booking-entry.ts

```ts
export * as roomRules from "./room-rules";
```

<!-- ノート: 公開されている一式を、まとまりのまま渡します。 -->

---

# 使う側 booking-view.ts

```ts
import { roomRules } from "./booking-entry";

console.log(roomRules.FLOOR_LABEL);
// 東棟
```

<!-- ノート: まとまりの名前を、波かっこで選んで読み込みます。 -->

---

<!-- _class: summary -->
# まとめ

export * as 名前 from で、別のファイルの公開をまとまりのまま再公開でき、使う側は名前付きで受け取れます。

<!-- ノート: export * as 名前 from で、別のファイルの公開をまとまりのまま再公開でき、使う側は名前付きで受け取れます。 -->
