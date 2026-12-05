---
sourceRefs: [SRC-mdn-js-array-length-20261204, SRC-typescriptbook-tsconfig-nouncheckedindexedaccess, SRC-mdn-js-closures-20261205, SRC-typescriptbook-values-types-variables-array-how-to-access-elements-in-an-array, SRC-mdn-js-comparison-20261119, SRC-mdn-js-addition-assignment-20261203, SRC-typescriptbook-statements-exception, SRC-typescriptbook-statements-control-flow-analysis-and-type-guard, SRC-mdn-api-console-log-20261205]
id: 8-3-3
title: 余りで先頭に戻る
takeaway: "呼び出し回数を配列の長さで割った余りを添字にすると、末尾の次に先頭へ戻れます。"
introduces: []
requires: [クロージャ]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 8-3-3 余りで先頭に戻る

<!-- ノート: 町の図書室で、来館者を三つの受付窓口へ順に案内します。 -->

---

# 三つの窓口を順に案内する

東口、西口、北口の順で案内します。
4 人目からはまた東口へ案内したい場面です。

<!-- ノート: 回数は 0 から数えます。案内先が一つもない場合は、案内を始める前に知らせます。 -->

---

# 覚えること

呼び出し回数を配列の長さで割った余りを添字にすると、末尾の次に先頭へ戻れます。

窓口が 3 つなら、`turn % 3` は 0、1、2、0 の順になります。

<!-- ノート: 実際の配列の長さは length で読みます。空なら余りを求める前に、外側の関数で例外を投げます。 -->

---

# 余りで窓口の添字を決める

```ts
function makeDeskGuide(deskCodes: readonly string[]): () => string {
  if (deskCodes.length === 0) {
    throw new Error("窓口なし");
  }
  let turn = 0;
  return () => {
    const code = deskCodes[turn % deskCodes.length]; // 余りを添字にする
    if (code === undefined) {
      throw new Error("窓口なし");
    }
    turn += 1;
    return code;
  };
}
```

<!-- ノート: 受講環境では添字で読んだ値の型に undefined が残ります。空配列の検査とは別に、読んだ値があるかを確かめてから返します。 -->

---

# 4 人目は先頭の窓口へ戻る

```ts
const desks = ["東口", "西口", "北口"];
const guide = makeDeskGuide(desks);
console.log(guide()); // => 東口
console.log(guide()); // => 西口
console.log(guide()); // => 北口
console.log(guide()); // => 東口
```

窓口が 3 つなので、4 人目の添字は `3 % 3` の結果の `0` です。

参考資料は[MDN「Array: length」](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/length)、[サバイバルTypeScript「noUncheckedIndexedAccess」](https://typescriptbook.jp/reference/tsconfig/nouncheckedindexedaccess)、[MDN「Closures」](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures)です。説明とコード例は教材用に作成しています。

<!-- ノート: 前の例に続けて実行します。3 回目までに東口、西口、北口を使い、4 回目は東口です。 -->

---

<!-- _class: summary -->
# まとめ

呼び出し回数を配列の長さで割った余りを添字にすると、末尾の次に先頭へ戻れます。

<!-- ノート: 呼び出し回数を配列の長さで割った余りを添字にすると、末尾の次に先頭へ戻れます。 -->
