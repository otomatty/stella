**ヒント 1 日本語の手順**

```ts
// 関数 isSuccess を作る。200 か 404 か 500 の code を受け取り、true か false を返す
export function isSuccess() {
  // code が 200 と等しいか（true か false）を返す
}
```

**ヒント 2 コードへの直し方**

数のリテラル型も `|` でつなげます。引数の型は `200 | 404 | 500` です。「true か false」は `boolean` です。比べた結果は `true` か `false` なので、そのまま返せます。
