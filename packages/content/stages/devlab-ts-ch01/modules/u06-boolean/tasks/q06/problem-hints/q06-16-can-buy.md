**ヒント 1 日本語の手順**

```ts
export function canBuy(money: number, price: number, inStock: boolean): boolean {
  // money が price 以上、かつ inStock が true かどうか（true か false）を返す
}
```

**ヒント 2 コードへの直し方**

「以上」は `>=`、「かつ」は `&&` です。「inStock が true」は `inStock` とだけ書きます（q01 の問15 の `isMember` と同じ）。
