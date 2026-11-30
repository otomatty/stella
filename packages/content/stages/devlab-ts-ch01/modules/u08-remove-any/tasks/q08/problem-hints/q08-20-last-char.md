**ヒント 1 日本語の手順**

```ts
// 引数 text の型を string にする
// 戻り値の型を string にする
export function lastChar(text: any): any {
  return text.slice(-1);
}
```

**ヒント 2 コードへの直し方**

`slice(-1)` は、後ろから 1 文字を取り出した文字列を返します。1 文字も文字列なので `string` です。
