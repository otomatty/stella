---
sourceRefs: [SRC-mdn-js-array-push, SRC-typescriptbook-values-types-variables-array-spread-syntax-for-array, SRC-mdn-js-array-length-20261204]
id: 5-2-2
title: 追加後の長さを受け取る
takeaway: "`push(...newSeats)` で席番号を末尾に追加すると、その呼び出しから追加後の人数を受け取れます。"
introduces: []
requires: [残余引数]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 5-2-2 追加後の長さを受け取る

<!-- ノート: 閲覧席の案内端末で、順番待ちに入った席番号と現在の人数を記録します。 -->

---

# 新しい席番号を足したあとで人数を出す

待ち席には 4 番が入っています。7 番と 9 番が加わったら、席番号の並びと待ち人数を更新します。

<!-- ノート: すでに並んでいる席番号のあとへ新しい番号を足し、追加が終わった時点の人数を表示します。 -->

---

# 覚えること

`push(...newSeats)` で席番号を末尾に追加すると、その呼び出しから追加後の人数を受け取れます。

`push` は元の配列を更新し、その配列の新しい長さを数値で返します。

<!-- ノート: 呼び出し側のスプレッド構文で新しい席番号を広げます。push の戻り値は、追加した分と元からあった分を合わせた件数です。 -->

---

# 追加と同時に新しい人数を受け取る

```ts
const waiting = [4];
const newSeats = [7, 9];
const waitingCount = waiting.push(...newSeats); // 末尾に 7 と 9
console.log(waitingCount); // => 3
console.log(waiting); // => [4, 7, 9]
```

<!-- ノート: push に 7 と 9 が一つずつ渡り、4 のあとに追加されます。waitingCount には更新後の 3 が入ります。 -->

---

# 変わる配列と返る数値を見分ける

| 確かめる値 | 追加前 | 追加後 |
| --- | --- | --- |
| `waiting` | `[4]` | `[4, 7, 9]` |
| `waiting.length` | `1` | `3` |

追加したのは 2 件で、`push` が返すのは追加後の 3 件です。

参考資料は[MDN の「Array.prototype.push()」](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/Array/push)、[サバイバルTypeScriptの「配列のスプレッド構文」](https://typescriptbook.jp/reference/values-types-variables/array/spread-syntax-for-array)です。説明とコード例は教材用に作成しています。

<!-- ノート: 人数を使う行は、すでに受け取った waitingCount を読めます。追加する値がなければ、配列の長さはそのままです。 -->

---

<!-- _class: summary -->
# まとめ

`push(...newSeats)` で席番号を末尾に追加すると、その呼び出しから追加後の人数を受け取れます。

<!-- ノート: `push(...newSeats)` で席番号を末尾に追加すると、その呼び出しから追加後の人数を受け取れます。 -->
