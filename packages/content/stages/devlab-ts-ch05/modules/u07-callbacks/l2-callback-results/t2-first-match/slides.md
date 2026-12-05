---
sourceRefs: [SRC-typescriptbook-functions-callback-functions, SRC-mdn-js-return-20261119, SRC-mdn-js-array-entries-20261204, SRC-mdn-js-for-20261204, SRC-mdn-js-comparison-20261119, SRC-typescriptbook-statements-for-of]
id: 7-2-2
title: 最初の一致を結果にする
takeaway: "最初に判定が true になったときは要素を返し、一致がなければ undefined を返します。"
introduces: []
requires: [コールバック関数]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 7-2-2 最初の一致を結果にする

<!-- ノート: 町の図書室で、確認が必要な貸出記録を古い記録から探します。 -->

---

# 確認を始める記録を一つ選ぶ

記録には 5 日、16 日、20 日という貸出日数が入っています。最初の対象の日数を、督促を始める担当者に渡します。

<!-- ノート: この例では 14 日を超える貸出を対象にします。条件を満たす記録が二つあるときの戻り値を追います。 -->

---

# 覚えること

最初に判定が true になったときは要素を返し、一致がなければ undefined を返します。

<!-- ノート: 一致したかだけを伝えるなら true で足ります。記録を使う仕事では、判定した要素そのものを return します。 -->

---

# 対象になった記録の日数を返す

```ts
function overdueDays(
  loans: readonly number[], isOverdue: (loanDays: number) => boolean,
): number | undefined {
  for (const loanDays of loans) {
    if (isOverdue(loanDays)) {
      return loanDays; // 最初に一致した日数
    }
  }
  return undefined;
}
const late = (days: number): boolean => days > 14;
const loans = [5, 16, 20];
console.log(overdueDays(loans, late)); // => 16
console.log(overdueDays([5], late)); // => undefined
```

<!-- ノート: 5 日は条件を満たしません。16 日を見つけたところで戻るので、20 日は調べません。見つからない場合も戻れるように、戻り値の型には undefined を含めます。 -->

---

# 日数が必要か、位置が必要かを決める

| 探すもの | 一致したとき | 一致しなかったとき |
| --- | --- | --- |
| 要素の日数 | `16` | `undefined` |
| 配列の中の位置 | `1` | `-1` |

位置が必要なら、`entries()` で得た `[index, loanDays]` のうち `index` を返します。

配列がなく、指定回数だけ呼ぶときは、`for` で 0 から回数未満までの番号を渡せます。

参考資料は[サバイバルTypeScript: コールバック関数 (callback-functions)](https://typescriptbook.jp/reference/functions/callback-functions)、[return](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/return#description)、[Array.prototype.entries()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/entries)、[for](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for)です。説明とコード例は教材用に作成しています。

<!-- ノート: 添字は 0 から始まるので、16 日の位置は 1 です。位置を返す場合は、有効な添字にない -1 で未発見を表せます。指定回数だけ呼ぶときも、0 始まりなら for で 0 から回数未満までの番号を作れます。 -->

---

<!-- _class: summary -->
# まとめ

最初に判定が true になったときは要素を返し、一致がなければ undefined を返します。

<!-- ノート: 最初に判定が true になったときは要素を返し、一致がなければ undefined を返します。 -->
