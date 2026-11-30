**ヒント 1 日本語の手順**

```ts
export function collatzSteps(n: number): number {
  // 今の数 current を入れ直せる変数として作り、引数 n を写す
  // 回数 steps を入れ直せる変数として作り、0 を入れる
  // current が 1 と等しくない間くり返す
  //   current が偶数なら current ÷ 2、そうでなければ current × 3 + 1 を、current に入れ直す
  //   steps を 1 増やす
  // steps を返す
}
```

**ヒント 2 コードへの直し方**

「等しくない」は `!==`、「偶数」は「2 で割った余りが 0 と等しい」です。偶数と奇数の処理は `if` と `else` で分けます。
