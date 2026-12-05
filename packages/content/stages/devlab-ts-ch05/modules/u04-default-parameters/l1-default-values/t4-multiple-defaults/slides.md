---
sourceRefs: [SRC-typescriptbook-functions-default-parameters, SRC-typescriptbook-functions-function-parameters, SRC-typescriptbook-values-types-variables-string]
id: 4-1-4
title: 引数ごとに既定値を書く
takeaway: "既定値を引数ごとに書くと、変えたい位置にだけ値を渡せます。"
introduces: []
requires: [デフォルト引数]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 4-1-4 引数ごとに既定値を書く

<!-- ノート: 町の図書室の窓口について、開室から閉室までの時間を案内します。 -->

---

# 閉室時刻だけを延ばす日がある

窓口は通常 9 時から 18 時まで開いています。
催しの日は、閉室時刻だけを 20 時に変えます。

<!-- ノート: 開室と閉室の時刻は別々に変わることがあります。閉室だけを延ばす日は、通常の開室時刻をどう使えばよいでしょうか。 -->

---

# 覚えること

既定値を引数ごとに書くと、変えたい位置にだけ値を渡せます。

<!-- ノート: 開室時刻は一つ目、閉室時刻は二つ目です。前の位置で既定値を使い、後ろの位置を指定するには、前の位置に undefined を書きます。 -->

---

# 開室と閉室の既定値を並べる

```ts
function deskHours(opens = 9, closes = 18): string {
  return `${opens}〜${closes}時`; // 受付時間の案内を作る
}
console.log(deskHours()); // => 9〜18時
console.log(deskHours(10)); // => 10〜18時
console.log(deskHours(undefined, 20)); // => 9〜20時
console.log(deskHours(10, 20)); // => 10〜20時
```

<!-- ノート: 値は左から順に opens、closes に対応します。10 だけを渡すと opens が 10 になり、closes は 18 のままです。undefined と 20 を渡すと opens は 9 のまま、closes は 20 になります。 -->

---

# 位置ごとに使う値を確かめる

| 呼び出し | `opens` | `closes` | 戻り値 |
| --- | --- | --- | --- |
| `deskHours()` | 9 | 18 | 9〜18時 |
| `deskHours(10)` | 10 | 18 | 10〜18時 |
| `deskHours(undefined, 20)` | 9 | 20 | 9〜20時 |
| `deskHours(10, 20)` | 10 | 20 | 10〜20時 |

参考資料は[サバイバルTypeScriptの「デフォルト引数」](https://typescriptbook.jp/reference/functions/default-parameters)です。説明とコード例は教材用に作成しています。

<!-- ノート: 末尾の引数で既定値を使うなら、その引数を省略できます。先にある引数だけ既定値を使うなら、undefined でその位置を埋めます。 -->

---

<!-- _class: summary -->
# まとめ

既定値を引数ごとに書くと、変えたい位置にだけ値を渡せます。

<!-- ノート: 既定値を引数ごとに書くと、変えたい位置にだけ値を渡せます。 -->
