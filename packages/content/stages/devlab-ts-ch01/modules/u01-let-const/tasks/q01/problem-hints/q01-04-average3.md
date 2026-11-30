**ヒント 1 日本語の手順**

```ts
export function average3(a: number, b: number, c: number): number {
  // 合計 total を作り、a と b と c を足した数を入れる
  // total ÷ 3 を返す
}
```

**ヒント 2 コードへの直し方**

`a + b + c / 3` と 1 行で書くと、`c / 3` が先に計算されます。合計を先に変数に入れておけば、この間違いは起きません。
