**ヒント 1 日本語の手順**

```ts
export function digitSum(n: number): number {
  // 残り rest を入れ直せる変数として作り、引数 n を写す
  // 合計 total を入れ直せる変数として作り、0 を入れる
  // rest が 0 より大きい間くり返す
  //   total に、rest を 10 で割った余りを足す
  //   rest ÷ 10 を切り捨てた数を、rest に入れ直す
  // total を返す
}
```

**ヒント 2 コードへの直し方**

「〜の間くり返す」は `while`、「より大きい」は `>` です。最初に、引数を `let` の変数に写します。
