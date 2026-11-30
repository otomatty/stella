**ヒント 1 日本語の手順**

```ts
// 関数 nextLight を作る。"green" か "yellow" か "red" の light を受け取り、"green" か "yellow" か "red" を返す
export function nextLight() {
  // もし light が "green" と等しいなら
  //   "yellow" を返す
  // もし light が "yellow" と等しいなら
  //   "red" を返す
  // "green" を返す
}
```

**ヒント 2 コードへの直し方**

3 つ以上の値も `|` でつなげます。最後の行まで来るのは `"red"` のときだけなので、比べずに返せます。このまとめのサンプルの `waterLabel` と同じ形です。
