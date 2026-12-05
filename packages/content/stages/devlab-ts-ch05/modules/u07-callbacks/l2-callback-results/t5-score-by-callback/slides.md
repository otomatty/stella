---
sourceRefs: [SRC-typescriptbook-functions-callback-functions, SRC-typescriptbook-statements-if-else, SRC-typescriptbook-statements-for-of, SRC-mdn-js-comparison-20261119, SRC-mdn-js-logical-or-20261119, SRC-mdn-js-return-20261119]
id: 7-2-5
title: 渡された基準で候補を評価する
takeaway: "候補ごとの評価値をコールバック関数で求め、最も大きい値とその候補を一緒に残します。"
introduces: []
requires: [コールバック関数]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 7-2-5 渡された基準で候補を評価する

<!-- ノート: 町の図書室で、棚の幅を最も必要とする資料を調べます。 -->

---

# 番号からは資料の幅が分からない

資料番号は 24、18、31 です。棚の準備で必要なのは、一番幅を取る資料の番号です。

<!-- ノート: 資料番号と必要な幅は別の値です。24 番は 2 cm、18 番と 31 番は 4 cm 必要とします。 -->

---

# 覚えること

候補ごとの評価値をコールバック関数で求め、最も大きい値とその候補を一緒に残します。

<!-- ノート: 候補の幅を計算する関数を受け取ります。幅が大きくなったら、比べるための幅と、返すための資料番号を更新します。 -->

---

# 幅と資料番号を一緒に更新する

```ts
function widest(
  codes: readonly number[], spaceNeeded: (code: number) => number,
): number | undefined {
  let best: { code: number; width: number } | undefined;
  for (const code of codes) {
    const width = spaceNeeded(code);
    if (best === undefined || width > best.width) {
      best = { code, width }; // 資料番号と幅を更新する
    }
  }
  return best?.code;
}
const cm = (code: number): number => code === 24 ? 2 : 4;
console.log(widest([24, 18, 31], cm)); // => 18
```

<!-- ノート: 最初の資料は best が未定なので残します。次からは幅が best.width より大きいときにだけ、資料番号と幅を更新します。 -->

---

# 同じ幅なら先に見つけた資料を残す

| 資料番号 | 必要な幅 | 記録した番号 |
| --- | --- | --- |
| 24 | 2 cm | 24 |
| 18 | 4 cm | 18 |
| 31 | 4 cm | 18 |

資料が空なら候補を一度も更新せず、`undefined` が返ります。

参考資料は[サバイバルTypeScript: コールバック関数 (callback-functions)](https://typescriptbook.jp/reference/functions/callback-functions)、[サバイバルTypeScript: if-else文 (if-else)](https://typescriptbook.jp/reference/statements/if-else)、[サバイバルTypeScript: for文と for-of文 (for-of)](https://typescriptbook.jp/reference/statements/for-of)です。説明とコード例は教材用に作成しています。

<!-- ノート: 24 番で幅 2 を、18 番で幅 4 を記録します。31 番も幅 4 なので更新されません。幅の合計が欲しい場合は、番号を残す代わりに各幅を 0 から足します。 -->

---

<!-- _class: summary -->
# まとめ

候補ごとの評価値をコールバック関数で求め、最も大きい値とその候補を一緒に残します。

<!-- ノート: 候補ごとの評価値をコールバック関数で求め、最も大きい値とその候補を一緒に残します。 -->
