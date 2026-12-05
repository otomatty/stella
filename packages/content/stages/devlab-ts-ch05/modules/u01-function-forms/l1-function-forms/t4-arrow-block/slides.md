---
sourceRefs: [SRC-typescriptbook-functions-arrow-functions, SRC-mdn-js-comparison-20261119, SRC-mdn-js-return-20261119, SRC-typescriptbook-statements-if-else]
id: 1-1-4
title: アロー関数のブロックから値を返す
takeaway: "アロー関数の本体を波かっこで囲んだら、返す値を return で指定します。"
introduces: []
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 1-1-4 アロー関数のブロックから値を返す

<!-- ノート: 閲覧席を 60 分以上使ったときは、受付の残り時間を 0 分と表示します。 -->

---

# 枠を過ぎたときの残り時間を決める

75 分使ったときに 60 から 75 を引くと、残りは −15 分になります。
受付の表示では、枠を使い切ったら残りを 0 分にします。

<!-- ノート: 60 分以上の場合と、まだ枠が残っている場合を分けて計算します。 -->

---

# 覚えること

アロー関数の本体を波かっこで囲んだら、返す値を return で指定します。

<!-- ノート: 波かっこで囲んだ本体をブロック本体と呼びます。if などの文が書けるので、条件に応じて別の値を返せます。 -->

---

# 枠を使い切ったら 0 を返す

```ts
const minutesLeft = (used: number): number => {
  if (used >= 60) {
    return 0; // 枠を使い切ったらここで終える
  }
  return 60 - used;
};
console.log(minutesLeft(20)); // => 40
console.log(minutesLeft(60)); // => 0
console.log(minutesLeft(75)); // => 0
```

<!-- ノート: 20 分なら if の中に入らず、最後の return へ進みます。60 分と 75 分は if の中で 0 を返して終わります。 -->

---

# 条件ごとに通る return を確かめる

| 呼び出し | `used >= 60` | 実行する行 | 戻り値 |
| --- | --- | --- | --- |
| `minutesLeft(20)` | 偽 | `return 60 - used;` | 40 |
| `minutesLeft(60)` | 真 | `return 0;` | 0 |
| `minutesLeft(75)` | 真 | `return 0;` | 0 |

参考資料はサバイバルTypeScriptの[「アロー関数」](https://typescriptbook.jp/reference/functions/arrow-functions)です。説明とコード例は教材用に作成しています。

<!-- ノート: 波かっこの中に計算式を書いた場合は、式の前に return を付けるとその値を呼び出し元へ返せます。この例は、どの入力でも一つの return で終わります。 -->

---

<!-- _class: summary -->
# まとめ

アロー関数の本体を波かっこで囲んだら、返す値を return で指定します。

<!-- ノート: アロー関数の本体を波かっこで囲んだら、返す値を return で指定します。 -->
