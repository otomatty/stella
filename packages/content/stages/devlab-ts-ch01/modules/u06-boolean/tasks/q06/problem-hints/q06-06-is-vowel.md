**ヒント 1 日本語の手順**

```ts
export function isVowel(char: string): boolean {
  // char の文字数が 1 と等しい、かつ "aeiou" に char を小文字にしたものが含まれるかどうか（true か false）を返す
}
```

**ヒント 2 コードへの直し方**

文字数は `.length`、小文字にするのは `.toLowerCase()`、含まれるかは `.includes()` です。`"aeiou".includes("ae")` も `true` になるので、1 文字かどうかも確かめます。
