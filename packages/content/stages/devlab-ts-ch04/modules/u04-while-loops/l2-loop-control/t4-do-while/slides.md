---
sourceRefs: [SRC-mdn-js-do-while-20261204, SRC-mdn-js-while-20261204, SRC-mdn-js-return-20261119, SRC-mdn-js-comparison-20261119]
id: 4-2-4
title: 最初の 1 回を実行する
takeaway: "最初の点検記録を付けてから続けるかを調べるときは do-while を使います。"
introduces: ["do-while"]
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 4-2-4 最初の 1 回を実行する

<!-- ノート: 町の図書室で、開室前の点検を行った回数を記録します。 -->

---

# 予定が 0 回の日にも最初の点検を行う

開室時は、予定していた点検の回数に達するまで点検を行います。
予定が 0 回の日でも、開室前の最初の点検は記録します。

<!-- ノート: 最初の点検を必ず行い、追加で点検するかをあとで決めます。 -->

---

# 覚えること

最初の点検記録を付けてから続けるかを調べるときは do-while を使います。

<!-- ノート: do-while は、do の波かっこの中を実行したあとで while の条件を調べる文です。最初の判定が false でも、本体は 1 回実行済みです。 -->

---

# 記録を付けてから回数を比べる

```ts
function recordChecks(planned: number): number {
  let recorded = 0;
  do {
    recorded++; // その回の点検を記録する
  } while (recorded < planned);
  return recorded;
}
console.log(recordChecks(0)); // => 1
console.log(recordChecks(3)); // => 3
```

<!-- ノート: do の中で最初の記録を付けます。そのあとで回数が予定より少ないかを比べます。条件の閉じかっこのあとにはセミコロンを書きます。 -->

---

# 予定が 0 回のときの記録

`recordChecks(0)` では、最初に条件を調べる時点で何回記録していますか？

- A. 0 回
- B. 1 回
- C. 2 回

参考資料は[MDN: do...while](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/do...while)、[MDN: while](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/while)です。説明とコード例は教材用に作成しています。

<!-- ノート: 5 秒考えます。答えは B です。A の 0 回は、最初に条件を調べる while で止まった場合です。B の 1 回目は条件の前に記録します。C の 2 回目には条件が true の場合だけ進みます。 -->

---

<!-- _class: summary -->
# まとめ

最初の点検記録を付けてから続けるかを調べるときは do-while を使います。

<!-- ノート: 最初の点検記録を付けてから続けるかを調べるときは do-while を使います。 -->
