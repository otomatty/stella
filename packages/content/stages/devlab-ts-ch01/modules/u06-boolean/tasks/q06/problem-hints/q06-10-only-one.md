**ヒント 1 日本語の手順**

```ts
export function onlyOne(a: boolean, b: boolean): boolean {
  // a と b が等しくないかどうか（true か false）を返す
}
```

**ヒント 2 コードへの直し方**

片方だけが true のとき、a と b は違う値です。だから「等しくない」の `!==` で比べられます。`&&` と `||` と `!` を組み合わせて書いてもかまいません。
