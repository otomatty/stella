---
sourceRefs: [SRC-typescriptbook-functions-arrow-functions, SRC-typescriptbook-values-types-variables-array-how-to-loop-an-array, SRC-typescriptbook-values-types-variables-array-array-operations]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 次のコードが表示する値はどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t1-arrow-function -->

```ts
// 冊数からスタンプの数を求める関数を変数に入れる
const toStamps = (count: number) => count * 2;
// 8 冊分のスタンプの数を表示する
console.log(toStamps(8));
```

- A. 数値の `8`
- B. 数値の `16`
- C. `undefined`

<details>
<summary>解答</summary>

**B** — `count` に `8` が入り、矢印の右の式 `count * 2` の値が返ります。この形では `return` を書かなくても、戻り値は `16` です。

</details>

### Q2. 次のコードの `points` の値と型の組はどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t2-map -->

```ts
// 3 日間の貸出冊数を用意する
const counts = [12, 8, 15];
// 日ごとの冊数をポイントに変える
const points = counts.map((count) => count * 10);
// ポイントの配列を表示する
console.log(points);
```

- A. 値は `[120, 80, 150]`、型は `number[]`
- B. 値は `[12, 8, 15]`、型は `number[]`
- C. 値は `["120", "80", "150"]`、型は `string[]`

<details>
<summary>解答</summary>

**A** — 各要素を `count` として受け取り、10 を掛けた数値を返します。返ってきた数値を順に並べるので、値は `[120, 80, 150]`、型は `number[]` です。

</details>

### Q3. 次のコードが最後に表示する配列は `[12, 15]` です。
<!-- kind: boolean; skills: devlab-ts-ch02; topic: t3-filter -->

```ts
// 3 日間の貸出冊数を用意する
const counts = [12, 8, 15];
// 10 冊以上あった日の冊数だけを表示する
console.log(counts.filter((count) => count >= 10));
// 元の貸出冊数を表示する
console.log(counts);
```

- A. 正しい
- B. 誤り

<details>
<summary>解答</summary>

**B** — 最初の表示は `[12, 15]` ですが、最後の表示は `[12, 8, 15]` です。`filter` は条件に合う要素だけの新しい配列を作り、元の `counts` は変えません。

</details>

### Q4. 次のコードが表示する値の組はどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t4-array-search -->

```ts
// 新着の本の題名を用意する
const titles = ["海の図鑑", "山の図鑑", "星の図鑑"];
// 配列に「山」という要素があるかを表示する
console.log(titles.includes("山"));
// 星の図鑑の番号を表示する
console.log(titles.indexOf("星の図鑑"));
```

- A. 最初は `true`、次は `2`
- B. 最初は `false`、次は `3`
- C. 最初は `false`、次は `2`

<details>
<summary>解答</summary>

**C** — 配列には `"山の図鑑"` がありますが、要素全体が `"山"` と同じものはありません。番号は `0` から数えるので、三つ目の `"星の図鑑"` の番号は `2` です。

</details>

### Q5. 次のコードが表示する文字列はどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t5-join -->

```ts
// 新着の本の題名を用意する
const titles = ["海の図鑑", "山の図鑑", "星の図鑑"];
// 題名をスラッシュと空白でつないで表示する
console.log(titles.join(" / "));
```

- A. `"海の図鑑 / 山の図鑑 / 星の図鑑"`
- B. `" / 海の図鑑 / 山の図鑑 / 星の図鑑 / "`
- C. `"海の図鑑山の図鑑星の図鑑"`

<details>
<summary>解答</summary>

**A** — `join` は要素の間にだけ、指定した `" / "` を入れます。先頭や最後には区切りを付けず、一つの文字列を返します。

</details>

### Q6. 矢印の記号を使って関数を書く形を何と呼びますか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t1-arrow-function -->

- A. 条件演算子
- B. 省略記法
- C. アロー関数

<details>
<summary>解答</summary>

**C** — 「矢印の記号を使って関数を書く形」をアロー関数と呼びます。条件演算子は条件に応じて値を選び、省略記法はオブジェクトを作るときに同じ名前を 1 回だけ書きます。

</details>
