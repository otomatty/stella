**ヒント 1 日本語の手順**

```ts
// 引数 text の型を string にする
// 戻り値の型を number にする
export function toNumber(text: any): any {
  return Number(text);
}
```

**ヒント 2 コードへの直し方**

受け取るのは `"42"` のような文字列、返すのは `42` のような数値です。引数と戻り値で型が違います。
