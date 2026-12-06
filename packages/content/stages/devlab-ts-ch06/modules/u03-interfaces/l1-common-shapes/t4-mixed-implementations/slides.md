---
sourceRefs: [SRC-typescriptlang-handbook-interfaces-20261206, SRC-typescriptbook-object-oriented-interface-implementing-interfaces, SRC-mdn-js-comparison-20261119, SRC-typescriptbook-object-oriented-class-methods, SRC-typescriptlang-handbook-parameter-properties-20261206, SRC-mdn-js-array-map-20261203]
id: 3-1-4
title: 同じ型で別の実装を扱う
takeaway: "共通のインターフェース型の配列に、同じメソッドを持つ別々のクラスの値を入れて扱えます。"
introduces: []
requires: [クラス, インターフェース, implements]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 3-1-4 同じ型で別の実装を扱う

<!-- ノート: 町の図書室に、通常貸出と短期貸出があります。受付端末で二つの返却期日をまとめて表示します。 -->

---

# 二つの貸出期間の期日を並べる

通常貸出は 14 日間、短期貸出は 3 日間です。どちらも受付が渡す貸出日は 3 です。

<!-- ノート: 計算の中身は貸出の種類ごとに決まっています。受付側では、二つの期日を一覧にします。 -->

---

# 覚えること

共通のインターフェース型の配列に、同じメソッドを持つ別々のクラスの値を入れて扱えます。

<!-- ノート: どちらのクラスにも、数値を受け取って数値を返す dueDay があります。配列の要素の型を LoanPolicy にそろえます。 -->

---

# 同じ呼び出し方で期日を求める

```ts
interface LoanPolicy {
  dueDay(checkoutDay: number): number;
}

class StandardLoan implements LoanPolicy {
  dueDay(checkoutDay: number): number {
    return checkoutDay + 14;
  }
}
class ShortLoan implements LoanPolicy {
  dueDay(checkoutDay: number): number {
    return checkoutDay + 3;
  }
}

const policies: readonly LoanPolicy[] = [new StandardLoan(), new ShortLoan()];
const dueDays = policies.map((policy) => policy.dueDay(3));
console.log(dueDays); // => [17, 6]
```

<!-- ノート: 読み取り専用の配列に通常貸出と短期貸出を並べます。map は配列の順に各 dueDay を呼び、その戻り値を新しい配列に並べます。 -->

---

# どの計算が呼ばれるかを追う

| 配列の要素 | 呼び出し | 期日 |
| --- | --- | --- |
| `StandardLoan` の値 | `policy.dueDay(3)` | 17 |
| `ShortLoan` の値 | `policy.dueDay(3)` | 6 |

参考資料は[TypeScript Handbook の「Interfaces」](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#interfaces)と[サバイバルTypeScriptの「インターフェースを実装する」](https://typescriptbook.jp/reference/object-oriented/interface/implementing-interfaces)です。説明とコード例は教材用に作成しています。

<!-- ノート: 受付側の呼び出し方は二つとも同じです。配列の各要素が持つメソッドの本体で期日を計算します。 -->

---

<!-- _class: summary -->
# まとめ

共通のインターフェース型の配列に、同じメソッドを持つ別々のクラスの値を入れて扱えます。

<!-- ノート: 共通のインターフェース型の配列に、同じメソッドを持つ別々のクラスの値を入れて扱えます。 -->
