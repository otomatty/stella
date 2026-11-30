**ヒント 1 日本語の手順**

```ts
// 引数 count の型を number にする
// 戻り値の型を string にする
export function countLabel(count: any): any {
  // + でつないでいるのを、count を埋め込んだテンプレートリテラルに書き換える
  return count + "件";
}
```

**ヒント 2 コードへの直し方**

受け取るのは数値、返すのは文字列です。テンプレートリテラルに数値を埋め込むと、文字に変わります。
