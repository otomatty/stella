---
sourceRefs: [SRC-mdn-js-while-20261204, SRC-typescriptbook-values-types-variables-number, SRC-mdn-js-comparison-20261119, SRC-mdn-js-addition-assignment-20261203, SRC-mdn-js-return-20261119]
id: 4-1-3
title: 次の更新が上限内かを調べる
takeaway: "本を 1 冊載せたあとの重さが棚の耐荷重以下の間だけ、冊数を増やします。"
introduces: []
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 4-1-3 次の更新が上限内かを調べる

<!-- ノート: 町の図書室で、重い資料集を棚に何冊まで載せられるかを調べます。 -->

---

# 余裕があっても次の 1 冊が載るとは限らない

資料集はどれも 2 kg です。耐荷重は棚が支えられる重さの上限です。
7 kg までの棚に 6 kg 載っているとき、まだ重さには余裕があります。

<!-- ノート: 残り 1 kg で、もう 1 冊載せられるかを考えます。 -->

---

# 覚えること

本を 1 冊載せたあとの重さが棚の耐荷重以下の間だけ、冊数を増やします。

<!-- ノート: 今の重さに 2 kg を足した値を先に比べます。上限と同じ重さまでは載せられます。 -->

---

# 足したあとの重さを条件に書く

```ts
function shelfCapacity(limitKg: number): number {
  let totalKg = 0;
  let books = 0;
  while (totalKg + 2 <= limitKg) { // 次の 1 冊まで含めて判定する
    totalKg += 2;
    books++;
  }
  return books;
}
console.log(shelfCapacity(7)); // => 3
console.log(shelfCapacity(8)); // => 4
console.log(shelfCapacity(1)); // => 0
```

<!-- ノート: 上限 7 kg では、2、4、6 kg まで進みます。次の 8 kg は載せる前に止めます。上限が 8 kg なら 4 冊、1 kg なら最初から 0 冊です。 -->

---

# 重さが 6 kg のときに調べる値

上限が 7 kg で、今の重さが 6 kg です。ループの条件で比べる重さはどれですか？

- A. 今の重さの 6 kg
- B. 次の 1 冊を足した 8 kg
- C. 次に載せたい 1 冊の 2 kg

参考資料は[MDN: while](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/while)、[サバイバルTypeScript: number型](https://typescriptbook.jp/reference/values-types-variables/number)です。説明とコード例は教材用に作成しています。

<!-- ノート: 5 秒考えます。答えは B です。A では今の重さまでしか確認できません。B では次の合計が 7 kg を超えるので止まります。C は本 1 冊の重さだけを調べています。 -->

---

<!-- _class: summary -->
# まとめ

本を 1 冊載せたあとの重さが棚の耐荷重以下の間だけ、冊数を増やします。

<!-- ノート: 本を 1 冊載せたあとの重さが棚の耐荷重以下の間だけ、冊数を増やします。 -->
