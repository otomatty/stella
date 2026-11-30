母音は `a`、`e`、`i`、`o`、`u` の五つの英字です。

**ヒント 1 日本語の手順**

```ts
export function countVowels(text: string): number {
  // 母音 vowels を作り、"aeiou" を入れる
  // 数 count を入れ直せる変数として作り、0 を入れる
  // text から 1 文字ずつ c に取り出してくり返す
  //   もし vowels に c が含まれるなら
  //     count を 1 増やす
  // count を返す
}
```

**ヒント 2 コードへの直し方**

「vowels に c が含まれる」は、1-3-10 で確かめた `.includes()` を使います。問9 と同じ形で、条件だけが違います。
