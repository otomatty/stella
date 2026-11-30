**ヒント 1 日本語の手順**

```ts
// 引数 text の型を string にする
// 引数 times の型を number にする
// 戻り値の型を string にする
export function repeat(text: any, times: any): any {
  return text.repeat(times);
}
```

**ヒント 2 コードへの直し方**

2 つの引数で型が違います。くり返す文字列の `text` は `string`、回数の `times` は `number` です。
