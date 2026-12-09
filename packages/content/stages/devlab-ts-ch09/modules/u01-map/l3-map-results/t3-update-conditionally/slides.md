---
id: 1-3-3
title: 条件を満たしたときだけ記録を更新する
takeaway: "書き換える条件を決め、has や get で今の記録を確かめてから set すると、残したい値だけを台帳に書けます。"
introduces: [ReadonlyMap]
requires: [Map.get, Map.has, Map.set]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-map-20261209, SRC-mdn-js-map-has-20261209, SRC-mdn-js-map-set-20261209, SRC-mdn-js-map-get-20261209, SRC-typescriptbook-builtin-api-map]
---

<!-- _class: lead -->
# 1-3-3 条件を満たしたときだけ記録を更新する

<!-- ノート: 条件つきで台帳を書き換える場面です。 -->

---

# 残したい値だけ台帳に書きたい

部屋ごとに、最初に現れた位置を残します。
いちばん新しい受付時刻も残します。

<!-- ノート: いつ書き換えるかを部屋ごとに決める書き方を問います。 -->

---

# 覚えること

書き換える条件を決め、has や get で今の記録を確かめてから set すると、残したい値だけを台帳に書けます。

- 初回だけ書くなら、`!map.has(キー)` を確かめます。
- いちばん大きい値を残すなら、`get` した古い記録と比べます。
- 入力の Map を読むだけにするなら、型は `ReadonlyMap` です。

<!-- ノート: 条件を満たさないときは、set を呼びません。 -->

---

# 初回だけ書く

```ts
const firstIndex = new Map<string, number>();
["A1", "B2", "A1"].forEach((room, index) => {
  if (!firstIndex.has(room)) firstIndex.set(room, index);
});
console.log(firstIndex.get("A1"), firstIndex.get("B2")); // 0 1
```

A1 の位置は 0 のままです。

<!-- ノート: has で初回かを確かめます。 -->

---

# 新しい値だけ書く

```ts
const checkInByRoom = new Map<string, number>();
const logs: [string, number][] = [["A1", 510], ["A1", 490], ["A1", 540]];
for (const [room, minute] of logs) {
  const previous = checkInByRoom.get(room);
  if (previous === undefined || minute > previous) {
    checkInByRoom.set(room, minute);
  }
}
console.log(checkInByRoom.get("A1")); // 540
```

A1 には 540 が残ります。

<!-- ノート: get で古い記録と比べます。 -->

---

<!-- _class: summary -->
# まとめ

書き換える条件を決め、has や get で今の記録を確かめてから set すると、残したい値だけを台帳に書けます。

<!-- ノート: 書き換える条件を決め、has や get で今の記録を確かめてから set すると、残したい値だけを台帳に書けます。 -->
