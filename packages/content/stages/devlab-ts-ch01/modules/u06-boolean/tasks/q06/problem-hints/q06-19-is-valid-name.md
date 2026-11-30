**ヒント 1 日本語の手順**

```ts
export function isValidName(name: string, max: number): boolean {
  // name の文字数が 0 より大きい、かつ name の文字数が max 以下かどうか（true か false）を返す
}
```

**ヒント 2 コードへの直し方**

「空ではない」は「文字数が 0 より大きい」と言い換えられます。文字数は `.length`、「以下」は `<=` です。
