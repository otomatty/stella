**ヒント 1 日本語の手順**

```ts
export function countChar(text: string, char: string): number {
  // 数 count を入れ直せる変数として作り、0 を入れる
  // text から 1 文字ずつ c に取り出してくり返す
  //   もし c が char と等しいなら
  //     count を 1 増やす
  // count を返す
}
```

**ヒント 2 コードへの直し方**

「1 文字ずつ取り出してくり返す」は `for-of`、「もし〜なら」は `if`、「等しい」は `===`、「1 増やす」は `++` です。
