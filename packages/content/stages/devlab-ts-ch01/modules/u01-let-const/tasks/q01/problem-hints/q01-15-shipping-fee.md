**ヒント 1 日本語の手順**

```ts
export function shippingFee(subtotal: number, isMember: boolean): number {
  // 送料 fee を入れ直せる変数として作り、500 を入れる
  // もし subtotal が 3000 以上、または isMember が true なら
  //   fee に 0 を入れ直す
  // fee を返す
}
```

**ヒント 2 コードへの直し方**

「以上」は `>=`、「または」は `||` です。「isMember が true」は、`isMember` とだけ書きます。
