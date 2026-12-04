---
sourceRefs: [SRC-typescriptbook-statements-if-else, SRC-typescriptbook-values-types-variables-number, SRC-mdn-js-comparison-20261119, SRC-mdn-js-return-20261119]
id: 1-2-2
title: 決めた値を分岐のあとで使う
takeaway: "会員区分ごとに貸出上限を変数へ入れると、分岐のあとで貸出中の冊数と比べられます。"
introduces: []
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 1-2-2 決めた値を分岐のあとで使う

<!-- ノート: 町の図書室で、あと 1 冊借りられるかを調べます。会員区分で変わる値と、どの会員にも共通する判断を見ます。 -->

---

# 会員区分によって借りられる冊数が違う

一般会員は 5 冊まで、臨時会員は 2 冊まで借りられます。
受付では、貸出中の冊数から、さらに借りられるかを確かめます。

<!-- ノート: 同じ 2 冊を借りている場合でも、会員区分によって追加の貸出ができるか変わります。 -->

---

# 覚えること

会員区分ごとに貸出上限を変数へ入れると、分岐のあとで貸出中の冊数と比べられます。

<!-- ノート: 先に会員区分から上限を決めます。貸出中の冊数がその上限より少ないかどうかは、分岐が終わってから一度だけ調べます。 -->

---

# 分岐の外で上限と冊数を比べる

```ts
// 会員区分と貸出中の冊数から追加貸出の可否を返す
function canBorrowAnother(isRegularMember: boolean, borrowedCopies: number): boolean {
  // どちらの分岐でも使う変数を用意する
  let loanLimit: number;
  // 一般会員には 5 冊の上限を設定する
  if (isRegularMember) {
    loanLimit = 5;
  } else {
    // 臨時会員には 2 冊の上限を設定する
    loanLimit = 2;
  }
  // 分岐で決めた上限と現在の冊数を比べる
  return borrowedCopies < loanLimit;
}
// 2 冊を貸出中の一般会員と臨時会員を比べる
console.log(canBorrowAnother(true, 2), canBorrowAnother(false, 2));
// => true false
```

<!-- ノート: 一般会員の上限には 5、臨時会員の上限には 2 が入ります。同じ return の行に進んで、分岐で入れた値を使います。 -->

---

# それぞれの上限の前後を確かめる

```ts
// 会員区分に合った上限で、追加貸出の可否を返す
function canBorrowAnother(isRegularMember: boolean, borrowedCopies: number): boolean {
  // 分岐の外に上限を入れる変数を置く
  let loanLimit: number;
  // 一般会員には 5 冊の上限を設定する
  if (isRegularMember) {
    loanLimit = 5;
  } else {
    // 臨時会員には 2 冊の上限を設定する
    loanLimit = 2;
  }
  // どちらの分岐から来ても同じ比較を使う
  return borrowedCopies < loanLimit;
}
// 一般会員の上限の前、ちょうど、後を確かめる
console.log(canBorrowAnother(true, 4), canBorrowAnother(true, 5), canBorrowAnother(true, 6));
// => true false false
// 臨時会員の上限の前、ちょうど、後を確かめる
console.log(canBorrowAnother(false, 1), canBorrowAnother(false, 2), canBorrowAnother(false, 3));
// => true false false
```

参考資料は[サバイバルTypeScript: if-else文](https://typescriptbook.jp/reference/statements/if-else)、[サバイバルTypeScript: number型](https://typescriptbook.jp/reference/values-types-variables/number)です。説明とコード例は教材用に作成しています。

<!-- ノート: どちらの会員も上限の 1 冊手前なら借りられます。上限と同じ冊数になったら、追加では借りられません。 -->

---

<!-- _class: summary -->
# まとめ

会員区分ごとに貸出上限を変数へ入れると、分岐のあとで貸出中の冊数と比べられます。

<!-- ノート: 会員区分ごとに貸出上限を変数へ入れると、分岐のあとで貸出中の冊数と比べられます。 -->
