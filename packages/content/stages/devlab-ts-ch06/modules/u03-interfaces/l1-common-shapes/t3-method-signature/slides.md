---
sourceRefs: [SRC-typescriptbook-object-oriented-interface-implementing-interfaces, SRC-typescriptbook-object-oriented-class-methods, SRC-mdn-js-comparison-20261119, SRC-typescriptlang-handbook-interfaces-20261206, SRC-typescriptlang-handbook-parameter-properties-20261206, SRC-typescriptbook-object-oriented-class-constructor]
id: 3-1-3
title: メソッドの形を書く
takeaway: "インターフェースにメソッド名と引数・戻り値の型を書くと、呼び出しに必要な形を決められます。"
introduces: []
requires: [インターフェース, implements]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 3-1-3 メソッドの形を書く

<!-- ノート: 町の図書室の端末に、貸出日から返却期日を表示します。 -->

---

# 貸出日を渡して期日を受け取る

受付は貸出日を数値で渡し、期日を数値で受け取ります。通常の貸出期間は 14 日間です。

<!-- ノート: 貸出の決まりを使う側が、何を渡せば何を受け取れるかを型に書きます。 -->

---

# 覚えること

インターフェースにメソッド名と引数・戻り値の型を書くと、呼び出しに必要な形を決められます。

<!-- ノート: メソッドの名前、かっこの中の引数、かっこの後ろの戻り値の型を書きます。インターフェースではその行をセミコロンで終えます。 -->

---

# 通常の貸出で期日を求める

```ts
interface LoanPolicy {
  dueDay(checkoutDay: number): number;
}

class StandardLoan implements LoanPolicy {
  dueDay(checkoutDay: number): number {
    return checkoutDay + 14; // 貸出日から 14 日後
  }
}
const policy: LoanPolicy = new StandardLoan();
console.log(policy.dueDay(3)); // => 17
```

<!-- ノート: 3 が checkoutDay に入ります。StandardLoan の本体で 14 を足すので、17 が返ります。 -->

---

# 呼び出しの形と計算の場所を読む

| 書く場所 | 決めること |
| --- | --- |
| `LoanPolicy` | 貸出日を数値で受け取り、期日を数値で返す |
| `StandardLoan` | 受け取った貸出日に 14 を足して返す |

参考資料は[サバイバルTypeScriptの「インターフェースを実装する」](https://typescriptbook.jp/reference/object-oriented/interface/implementing-interfaces)です。説明とコード例は教材用に作成しています。

<!-- ノート: 受付は LoanPolicy の宣言を読めば呼び出し方が分かります。何日を足すかは StandardLoan の本体で決めます。 -->

---

<!-- _class: summary -->
# まとめ

インターフェースにメソッド名と引数・戻り値の型を書くと、呼び出しに必要な形を決められます。

<!-- ノート: インターフェースにメソッド名と引数・戻り値の型を書くと、呼び出しに必要な形を決められます。 -->
