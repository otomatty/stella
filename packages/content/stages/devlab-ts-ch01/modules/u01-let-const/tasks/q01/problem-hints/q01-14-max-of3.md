**ヒント 1 日本語の手順**

```ts
export function maxOf3(a: number, b: number, c: number): number {
  // 最大 max を入れ直せる変数として作り、a を入れる
  // もし b が max より大きいなら
  //   max に b を入れ直す
  // もし c が max より大きいなら
  //   max に c を入れ直す
  // max を返す
}
```

**ヒント 2 コードへの直し方**

「より大きい」は `>` です。`if` を 2 つ、この順に並べます。
