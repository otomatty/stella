---
sourceRefs: [SRC-typescriptbook-functions-callback-functions, SRC-typescriptbook-statements-if-else, SRC-mdn-js-comparison-20261119, SRC-mdn-js-array-push, SRC-typescriptbook-statements-for-of]
id: 7-1-3
title: 判定を関数に任せる
takeaway: "判定をコールバック関数に任せ、戻り値が true のときだけ元の要素を集めます。"
introduces: []
requires: [コールバック関数]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 7-1-3 判定を関数に任せる

<!-- ノート: 町の図書室で、残りの閲覧枠に収まる利用時間を表示します。 -->

---

# 残り時間によって選べる候補が変わる

候補は 15 分、30 分、45 分です。閉室までの残り時間が変わると、選べる候補も変わります。

<!-- ノート: ここでは残りが 30 分です。閲覧時間の候補は同じ配列を使い、残り時間に応じて判定を選びます。 -->

---

# 覚えること

判定をコールバック関数に任せ、戻り値が true のときだけ元の要素を集めます。

`(minutes: number) => boolean` を受け取り、`if` の条件で呼びます。

<!-- ノート: 判定の結果は true か false です。true のときは、判定に使った分数を結果に足します。 -->

---

# 残りの閲覧枠に収まる分数を集める

```ts
function slotOptions(
  slots: readonly number[], fitsSlot: (minutes: number) => boolean,
): number[] {
  const available: number[] = [];
  for (const minutes of slots) {
    if (fitsSlot(minutes)) {
      available.push(minutes); // 条件に合った分数を残す
    }
  }
  return available;
}
const fits = (minutes: number): boolean => minutes <= 30;
const slots = [15, 30, 45];
console.log(slotOptions(slots, fits)); // => [15,30]
```

<!-- ノート: 15 と 30 を渡したときは true なので、その分数を追加します。45 の判定は false なので、そのまま次へ進みます。 -->

---

# 判定の結果で追加するかを決める

| 呼び出し | 判定 | 追加する分数 |
| --- | --- | --- |
| `fitsSlot(15)` | true | 15 |
| `fitsSlot(30)` | true | 30 |
| `fitsSlot(45)` | false | — |

`slotOptions(slots, fits)` は `[15, 30]` を返します。

参考資料は[サバイバルTypeScript: コールバック関数 (callback-functions)](https://typescriptbook.jp/reference/functions/callback-functions)、[サバイバルTypeScript: if-else文 (if-else)](https://typescriptbook.jp/reference/statements/if-else)です。説明とコード例は教材用に作成しています。

<!-- ノート: 判定の関数だけ変えると、別の閉室時刻にも対応できます。候補を集める側には、何分を上限にしたかを書く場所がありません。 -->

---

<!-- _class: summary -->
# まとめ

判定をコールバック関数に任せ、戻り値が true のときだけ元の要素を集めます。

<!-- ノート: 判定をコールバック関数に任せ、戻り値が true のときだけ元の要素を集めます。 -->
