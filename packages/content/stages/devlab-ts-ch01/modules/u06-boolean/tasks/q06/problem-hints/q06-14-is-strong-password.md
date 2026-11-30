**ヒント 1 日本語の手順**

```ts
export function isStrongPassword(password: string): boolean {
  // password の文字数が 8 以上、かつ password に数字が含まれる、かつ password に英大文字が含まれるかどうか（true か false）を返す
}
```

**ヒント 2 コードへの直し方**

3 つの条件を `&&` でつなぎます。数字は `/\d/`、英大文字は `/[A-Z]/` で調べます（このまとめの表）。
