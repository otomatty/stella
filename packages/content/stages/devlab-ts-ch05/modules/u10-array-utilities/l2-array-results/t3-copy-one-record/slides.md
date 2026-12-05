---
sourceRefs: [SRC-mdn-js-array-map-20261203, SRC-typescriptbook-values-types-variables-object-spread-syntax-for-object, SRC-mdn-js-comparison-20261119, SRC-typescriptbook-statements-ternary-operator, SRC-mdn-api-console-log-20261205]
id: 10-2-3
title: 条件に合う記録だけを更新する
takeaway: "map で条件に合う記録をコピーして差し替えると、元の記録を保ったまま新しい一覧を作れます。"
introduces: []
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 10-2-3 条件に合う記録だけを更新する

<!-- ノート: 図書室で、窓口 12 を閉じたあとの一覧を作ります。 -->

---

# 変更前の一覧も保管したい

窓口 8 と 12 は、どちらも開いています。
窓口 12 を閉じた一覧を作り、変更前の一覧も履歴として残します。

<!-- ノート: 履歴の窓口 12 は開いた状態のまま、新しい一覧にある窓口 12 だけを閉じます。 -->

---

# 覚えること

map で条件に合う記録をコピーして差し替えると、元の記録を保ったまま新しい一覧を作れます。

<!-- ノート: map は新しい配列を作ります。その配列に入れる要素を、窓口番号に応じて選びます。 -->

---

# 窓口 12 の記録を展開して閉じる

```ts
type DeskState = { deskNo: number; isOpen: boolean };
function closeDesk12(logs: readonly DeskState[]): DeskState[] {
  return logs.map((log) =>
    log.deskNo === 12 ? { ...log, isOpen: false } : log, // 一致した記録を作り直す
  );
}
const deskLogs = [
  { deskNo: 8, isOpen: true },
  { deskNo: 12, isOpen: true },
];
const closed = closeDesk12(deskLogs);
console.log(closed.map((log) => log.isOpen)); // => [true, false]
console.log(deskLogs.map((log) => log.isOpen)); // => [true, true]
```

<!-- ノート: 窓口 8 は受け取った記録をそのまま返します。窓口 12 は展開したあとに isOpen を書き、新しい記録の値だけを false にします。 -->

---

# どの記録を作り直したか確かめる

| 窓口 | 変更前 | 新しい一覧 | 一覧に入る記録 |
| --- | --- | --- | --- |
| 8 | `true` | `true` | 元の記録 |
| 12 | `true` | `false` | コピーした記録 |

コピーの後ろに書いた `isOpen: false` が優先されます。

参考資料は[MDN の map()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map)、[サバイバルTypeScriptのオブジェクトのスプレッド構文](https://typescriptbook.jp/reference/values-types-variables/object/spread-syntax-for-object)です。説明とコード例は教材用に作成しています。

<!-- ノート: 別の配列を作っても、選ばなかった記録は共有されています。この処理で書き換えるのは、新しく作る窓口 12 の記録の状態だけです。 -->

---

<!-- _class: summary -->
# まとめ

map で条件に合う記録をコピーして差し替えると、元の記録を保ったまま新しい一覧を作れます。

<!-- ノート: map で条件に合う記録をコピーして差し替えると、元の記録を保ったまま新しい一覧を作れます。 -->
