**ヒント 1 日本語の手順**

```ts
// 引数 text の型を string にする
// 戻り値の型を string にする
export function shout(text: any): any {
  // 型を直すと、この行がエラーになる。エラーのメッセージを読んで直す
  return text.toUppercase();
}
```

**ヒント 2 コードへの直し方**

メソッドの名前のつづりが違います。大文字にするメソッドは、01章 q02 の問18 で使った `toUpperCase` です。エラーの `Did you mean …?` に、正しい名前の候補が出ています。
