**ヒント 1 日本語の手順**

```ts
// 引数 text の型を string にする
// 戻り値の型を string にする
export function firstChar(text: any): any {
  return text.charAt(0);
}
```

**ヒント 2 コードへの直し方**

TypeScript には 1 文字だけを表す型はありません。1 文字も文字列なので `string` です。
