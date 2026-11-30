**ヒント 1 日本語の手順**

```ts
// 関数 opposite を作る。"north" か "south" か "east" か "west" の direction を受け取り、同じ 4 つのどれかを返す
export function opposite() {
  // もし direction が "north" と等しいなら
  //   "south" を返す
  // もし direction が "south" と等しいなら
  //   "north" を返す
  // もし direction が "east" と等しいなら
  //   "west" を返す
  // "east" を返す
}
```

**ヒント 2 コードへの直し方**

引数と戻り値は、同じ `"north" | "south" | "east" | "west"` です。最後の行まで来るのは `"west"` のときだけです。
