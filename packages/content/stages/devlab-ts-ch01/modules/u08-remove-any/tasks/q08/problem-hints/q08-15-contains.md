**ヒント 1 日本語の手順**

```ts
// 引数 text と word の型を string にする
// 戻り値の型を boolean にする
export function contains(text: any, word: any): any {
  // 型を直すと、この行がエラーになる。エラーのメッセージを読んで直す
  return text.contain(word);
}
```

**ヒント 2 コードへの直し方**

メソッドの名前が違います。含まれているかを調べるメソッドは、01章 q01 の問16 で使った `includes` です。このエラーには候補が出ないので、名前を思い出して直します。
