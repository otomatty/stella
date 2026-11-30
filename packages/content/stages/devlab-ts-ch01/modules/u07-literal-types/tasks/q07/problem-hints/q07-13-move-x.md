**ヒント 1 日本語の手順**

```ts
// 関数 moveX を作る。数の x と、"left" か "right" の direction を受け取り、数を返す
export function moveX() {
  // direction が "left" と等しいなら x から 1 を引いた数、そうでなければ x に 1 を足した数を返す
}
```

**ヒント 2 コードへの直し方**

引数が 2 つあり、型が違います。1 つ目は `number`、2 つ目は `"left" | "right"` です。返す値はどんな数にもなるので、戻り値は `number` です。
