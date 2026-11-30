**ヒント 1 日本語の手順**

```ts
// 引数 text の型を string にする
// 戻り値の型を number にする
export function lengthOf(text: any): any {
  return text.length;
}
```

**ヒント 2 コードへの直し方**

受け取るのは文字列なので `string`、返すのは文字数なので `number` です。引数と戻り値で型が違います。
