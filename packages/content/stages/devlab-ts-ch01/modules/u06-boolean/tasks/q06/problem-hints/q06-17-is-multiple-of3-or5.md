**ヒント 1 日本語の手順**

```ts
export function isMultipleOf3Or5(n: number): boolean {
  // n を 3 で割った余りが 0 と等しい、または n を 5 で割った余りが 0 と等しいかどうか（true か false）を返す
}
```

**ヒント 2 コードへの直し方**

「割り切れる」は、q01 の問12（FizzBuzz）と同じく `%` と `===` で書きます。2 つを `||` でつなぎます。
