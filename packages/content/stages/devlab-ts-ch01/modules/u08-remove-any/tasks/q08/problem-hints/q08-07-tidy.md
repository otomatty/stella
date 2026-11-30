**ヒント 1 日本語の手順**

```ts
// 引数 text の型を string にする
// 戻り値の型を string にする
export function tidy(text: any): any {
  // 型を直すと、この行がエラーになる。エラーのメッセージを読んで直す
  return text.trimm();
}
```

**ヒント 2 コードへの直し方**

メソッドの名前のつづりが違います。前後の空白を取り除くメソッドは、01章 q05 の問9 で使った `trim` です。
