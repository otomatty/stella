---
sourceRefs: [SRC-typescriptbook-values-types-variables-object-how-to-loop-an-object, SRC-typescriptbook-values-types-variables-object-index-signature]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 次のコードが表示する文字列はどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t1-object-keys -->

```ts
// 題名ごとの在庫を用意する
const stock: { [title: string]: number } = { 海の図鑑: 2, 星の地図: 0, 森の手紙: 5 };
// キーを読点でつないで表示する
console.log(Object.keys(stock).join("、"));
```

- A. `"2、0、5"`
- B. `"海の図鑑、星の地図、森の手紙"`
- C. `"海の図鑑、森の手紙"`

<details>
<summary>解答</summary>

**B** — stock のキーは海の図鑑、星の地図、森の手紙です。Object.keys はこの順の配列を作り、join が間に読点を入れます。星の地図の値が 0 でも、キーは取り除かれません。

</details>

### Q2. 最後に表示する数値はどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t2-object-values -->

```ts
// 題名ごとの在庫を用意する
const stock: { [title: string]: number } = { 海の図鑑: 2, 星の地図: 0, 森の手紙: 5 };
// 0 冊の題名の数を用意する
let emptyTitles = 0;
// 値の配列から冊数を一つずつ取り出す
for (const count of Object.values(stock)) {
  // 0 冊かを調べる
  if (count === 0) {
    // 該当する題名の数を 1 増やす
    emptyTitles += 1;
  }
}
// 数えた結果を表示する
console.log(emptyTitles);
```

- A. `1`
- B. `3`
- C. `7`

<details>
<summary>解答</summary>

**A** — emptyTitles は 0 で始まります。Object.values の結果は `[2, 0, 5]` です。2 では増えず、0 で 1 になり、5 では変わりません。最後の値は 1 です。

</details>

### Q3. 最後に表示するオブジェクトはどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t3-write-by-key -->

```ts
// 索引に載せる題名を用意する
const titles: readonly string[] = ["海の図鑑", "星の地図", "海の生きもの"];
// 頭文字ごとの冊数を入れる空のオブジェクトを用意する
const headCounts: { [head: string]: number } = {};
// 題名を順に見る
for (const title of titles) {
  // 頭文字を取り出す
  const head = title.charAt(0);
  // その頭文字の冊数を増やす
  headCounts[head] = (headCounts[head] ?? 0) + 1;
}
// 数えた結果を表示する
console.log(headCounts);
```

- A. `{ 海: 1, 星: 1 }`
- B. `{ 海の図鑑: 1, 星の地図: 1, 海の生きもの: 1 }`
- C. `{ 海: 2, 星: 1 }`

<details>
<summary>解答</summary>

**C** — headCounts は空で始まります。海の図鑑では海がないので 0 を補って 1 にし、星の地図でも星を 1 にします。海の生きものでは海の 1 を読み、1 を足して 2 にします。キーは題名全体ではなく、charAt(0) で取った頭文字です。

</details>

### Q4. 次のコードが表示する配列はどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t4-object-entries -->

```ts
// 題名ごとの在庫を用意する
const stock: { [title: string]: number } = { 海の図鑑: 2, 星の地図: 0, 森の手紙: 5 };
// キーと値の組を表示する
console.log(Object.entries(stock));
```

- A. `[[2, "海の図鑑"], [0, "星の地図"], [5, "森の手紙"]]`
- B. `[["海の図鑑", 2], ["星の地図", 0], ["森の手紙", 5]]`
- C. `["海の図鑑", "星の地図", "森の手紙"]`

<details>
<summary>解答</summary>

**B** — 最初のプロパティから海の図鑑と 2、次から星の地図と 0、最後から森の手紙と 5 の組を作ります。各組の先頭がキー、二つ目が値です。それらを順に並べた配列を表示します。

</details>

### Q5. 最後に表示する値はどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t5-declare-later -->

```ts
// 本が登録されていない在庫を用意する
const stock: { [title: string]: number } = {};
// あとで題名を入れる変数を用意する
let fewest: string | undefined;
// 比較を始める値を用意する
let least = Infinity;
// 題名と冊数を順に取り出す
for (const [title, count] of Object.entries(stock)) {
  // 少ない冊数が見つかったか調べる
  if (count < least) {
    // 見つけた題名を入れる
    fewest = title;
    // 比較する冊数を更新する
    least = count;
  }
}
// 探した結果を表示する
console.log(fewest);
```

- A. 空文字列の `""`
- B. `Infinity`
- C. `undefined`

<details>
<summary>解答</summary>

**C** — stock は空です。fewest は初期値を書かずに用意したので undefined、least は Infinity で始まります。Object.entries は空の配列を返すため、ループは一度も回りません。fewest に代入しないまま、undefined を表示します。

</details>
