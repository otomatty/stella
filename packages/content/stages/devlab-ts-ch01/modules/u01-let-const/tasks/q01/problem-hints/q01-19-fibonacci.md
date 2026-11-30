**ヒント 1 日本語の手順**

```ts
export function fibonacci(n: number): number {
  // 1 つ前の数 prev を入れ直せる変数として作り、0 を入れる
  // 今の数 current を入れ直せる変数として作り、1 を入れる
  // i を 0 から、n より小さい間 1 ずつ増やしながらくり返す
  //   次の数 next を作り、prev と current を足した数を入れる
  //   prev に current を入れ直す
  //   current に next を入れ直す
  // prev を返す
}
```

**ヒント 2 コードへの直し方**

`next` はくり返しの中で毎回新しく作るので `const` です。`n` が 0 のときはくり返さず、`prev` の 0 を返します。
