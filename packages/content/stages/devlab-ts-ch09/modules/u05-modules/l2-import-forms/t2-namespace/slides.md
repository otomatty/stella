---
id: 5-2-2
title: 公開した値をひとまとまりで読む
takeaway: "import * as 名前 from で、公開された値を一つの名前にまとめ、ドットで一つずつ使えます。"
introduces: [名前空間, import * as]
requires: [名前付きエクスポート, 相対パス, 別名]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-modules-guide-20261209, SRC-mdn-js-import-20261209, SRC-mdn-js-export-20261209]
---

<!-- _class: lead -->
# 5-2-2 公開した値をひとまとまりで読む

<!-- ノート: 予約画面で使う決まりが増えても、どのファイルの値か分かるようにしたい。 -->

---

# やりたいこと

予約画面で使う決まりが増えても、どのファイルの値か分かるようにしたい。

<!-- ノート: 公開されている値を、一つのまとまりとして使うにはどう書けばよいでしょうか。 -->

---

# 覚えること

import * as 名前 from で、公開された値を一つの名前にまとめ、ドットで一つずつ使えます。

<!-- ノート: import * as 名前 from で、公開された値を一つの名前にまとめ、ドットで一つずつ使えます。 -->

---

# 公開する側 room-rules.ts

```ts
export const FLOOR_LABEL = "東棟";

export function seatsPerRow() {
  return 6;
}
```

<!-- ノート: 公開された値は二つです。 -->

---

# 使う側 booking-view.ts

```ts
import * as roomRules from "./room-rules";

console.log(roomRules.FLOOR_LABEL);
console.log(roomRules.seatsPerRow());
// 東棟
// 6
```

<!-- ノート: まとめた名前に続けて、ドットで値を選びます。 -->

---

<!-- _class: summary -->
# まとめ

import * as 名前 from で、公開された値を一つの名前にまとめ、ドットで一つずつ使えます。

<!-- ノート: import * as 名前 from で、公開された値を一つの名前にまとめ、ドットで一つずつ使えます。 -->
