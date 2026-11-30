**ヒント 1 日本語の手順**

```ts
export function compound(principal: number, rate: number, years: number): number {
  // 金額 amount を入れ直せる変数として作り、principal を入れる
  // i を 0 から、years より小さい間 1 ずつ増やしながらくり返す
  //   amount に (1 + rate ÷ 100) を掛ける
  // amount を四捨五入した数を返す
}
```

**ヒント 2 コードへの直し方**

「掛ける」は `*=`、四捨五入は `Math.round()` です。`1 + rate / 100` は、割り算が先に計算されます。
