**ヒント 1 日本語の手順**

```ts
// 引数 a と b の型を number にする
// 戻り値の型を number にする
export function larger(a: any, b: any): any {
  return Math.max(a, b);
}
```

**ヒント 2 コードへの直し方**

`Math.max()` は、渡した数のうち一番大きい数を返します（01章 q04 の問9）。返すのも数なので `number` です。
