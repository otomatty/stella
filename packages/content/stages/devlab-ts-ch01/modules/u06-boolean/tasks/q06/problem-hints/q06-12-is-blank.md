**ヒント 1 日本語の手順**

```ts
export function isBlank(text: string): boolean {
  // text の前後の空白を取り除いた文字列の文字数が 0 と等しいかどうか（true か false）を返す
}
```

**ヒント 2 コードへの直し方**

前後の空白を取り除くのは `.trim()` です（q05）。`.trim()` の結果に続けて `.length` と書けます。
