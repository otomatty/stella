**ヒント 1 日本語の手順**

```ts
export function splitBill(total: number, people: number): number {
  // 1 人分 perPerson を作り、total ÷ people を入れる
  // perPerson ÷ 100 を切り上げ、100 を掛けた数を返す
}
```

**ヒント 2 コードへの直し方**

÷ は `/`、切り上げは `Math.ceil()` です。100 で割ってから切り上げ、100 を掛けると、100 円単位の切り上げになります。
