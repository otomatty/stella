**ヒント 1 日本語の手順**

```ts
export function hasDigit(text: string): boolean {
  // text に数字が含まれるかどうか（true か false）を返す
}
```

**ヒント 2 コードへの直し方**

「数字が含まれる」は `/\d/` の `.test()` で調べます。このまとめの `hasNumber` の行と同じ形です。
