**ヒント 1 日本語の手順**

```ts
export function isOpen(hour: number, isHoliday: boolean): boolean {
  // もし isHoliday が true なら
  //   hour が 10 以上、かつ hour が 15 より小さいかどうか（true か false）を返す
  // hour が 9 以上、かつ hour が 18 より小さいかどうか（true か false）を返す
}
```

**ヒント 2 コードへの直し方**

「未満」は「より小さい」なので `<` です。「isHoliday が true」は `isHoliday` とだけ書きます。このまとめの説明のとおり、`if` の中で `return` すると関数はそこで終わるので、最後の行は平日のときだけ実行されます。
