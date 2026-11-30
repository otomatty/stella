**ヒント 1 日本語の手順**

```ts
// 関数 toggle を作る。"on" か "off" の state を受け取り、"on" か "off" を返す
export function toggle() {
  // state が "on" と等しいなら "off"、そうでなければ "on" を返す
}
```

**ヒント 2 コードへの直し方**

「"on" か "off"」は、型で `"on" | "off"` と書きます。引数の型と戻り値の型の両方に書きます。関数の中は、このまとめのサンプルの `signText` と同じ条件演算子の形です。
