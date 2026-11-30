**ヒント 1 日本語の手順**

```ts
// 引数 price の型を number にする
// 戻り値の型を string にする
export function priceText(price: any): any {
  // 型を直すと、この行がエラーになる。エラーのメッセージを読んで直す
  // + でつないでいるのを、テンプレートリテラルに書き換える
  return price.toLocalString("ja-JP") + "円";
}
```

**ヒント 2 コードへの直し方**

メソッドの名前のつづりが違います。カンマ区切りにするメソッドは、01章 q02 の問12 で使った `toLocaleString` です（Local の後ろに e があります）。直したメソッドの呼び出しを `${ }` の中に書き、後ろに「円」を付けます。
