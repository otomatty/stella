**ヒント 1 日本語の手順**

```ts
export function minutesToText(minutes: number): string {
  // 時間 hours を作り、minutes ÷ 60 を切り捨てた数を入れる
  // 分 rest を作り、minutes を 60 で割った余りを入れる
  // hours と rest を埋め込んだ「◯時間◯分」の文字列を返す
}
```

**ヒント 2 コードへの直し方**

1 行目と 2 行目は、問3 のサンプルの `packs` と `left` の行と同じ形です。3 行目はテンプレートリテラルで作ります。
