---
sourceRefs: [SRC-typescriptbook-values-types-variables-object-index-signature, SRC-typescriptbook-values-types-variables-object-how-to-loop-an-object, SRC-typescriptbook-functions-arrow-functions]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 最後に表示するオブジェクトはどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t1-array-values -->

```ts
// 題名と棚を持つ本の型を定義する
type Book = { title: string; shelf: string };
// 棚ごとにまとめたい本を用意する
const books: readonly Book[] = [
  // A 棚にある本
  { title: "海の図鑑", shelf: "A" },
  // B 棚にある本
  { title: "星の地図", shelf: "B" },
  // A 棚にある別の本
  { title: "森の手紙", shelf: "A" },
];
// 棚ごとの一覧を入れる空のオブジェクトを用意する
const byShelf: { [shelf: string]: string[] } = {};
// 本を一冊ずつ見る
for (const book of books) {
  // 今ある一覧を写し、題名を足した配列を入れる
  byShelf[book.shelf] = [...(byShelf[book.shelf] ?? []), book.title];
}
// 棚ごとの一覧を表示する
console.log(byShelf);
```

- A. `{ A: ["森の手紙"], B: ["星の地図"] }`
- B. `{ A: ["海の図鑑", "星の地図", "森の手紙"] }`
- C. `{ A: ["海の図鑑", "森の手紙"], B: ["星の地図"] }`

<details>
<summary>解答</summary>

**C** — 最初の A には配列がないので、空の配列から海の図鑑を足します。B も空から星の地図を足します。最後の A では、海の図鑑が入った配列を写し、森の手紙を足します。B の配列は変わりません。

</details>

### Q2. 次のコードが表示する文字列はどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t2-entries-to-text -->

```ts
// 題名ごとの在庫を用意する
const stock: { [title: string]: number } = { 海の図鑑: 2, 星の地図: 0, 森の手紙: 5 };
// 組を文字列にしてからつなぐ
const text = Object.entries(stock)
  // 受け取る位置で題名と冊数に分ける
  .map(([title, count]) => `${title}: ${count}冊`)
  // 三つの文字列を読点でつなぐ
  .join("、");
// つないだ文字列を表示する
console.log(text);
```

- A. `"海の図鑑: 2冊、星の地図: 0冊、森の手紙: 5冊"`
- B. `"2: 海の図鑑冊、0: 星の地図冊、5: 森の手紙冊"`
- C. `"海の図鑑: 2冊、森の手紙: 5冊"`

<details>
<summary>解答</summary>

**A** — Object.entries は題名が先、冊数が後の組を三つ作ります。map は各組を分けて受け取り、海の図鑑: 2冊、星の地図: 0冊、森の手紙: 5冊の三つの文字列にします。join が間に読点を入れます。0 冊の要素も取り除いていません。

</details>

### Q3. 最後に表示する配列はどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t3-arrow-block -->

```ts
// 題名ごとの在庫を用意する
const stock: { [title: string]: number } = { 海の図鑑: 2, 星の地図: 0, 森の手紙: 5 };
// 冊数に応じて案内文を選ぶ
const lines = Object.entries(stock).map(([title, count]) => {
  // 0 冊かを調べる
  if (count === 0) {
    // 0 冊なら在庫なしの文を返す
    return `${title}: 在庫なし`;
  }
  // それ以外なら冊数の文を返す
  return `${title}: ${count}冊`;
});
// 案内文の配列を表示する
console.log(lines);
```

- A. `["海の図鑑: 2冊", "星の地図: 0冊", "森の手紙: 5冊"]`
- B. `["海の図鑑: 2冊", "星の地図: 在庫なし", "森の手紙: 5冊"]`
- C. `[undefined, "星の地図: 在庫なし", undefined]`

<details>
<summary>解答</summary>

**B** — 最初の 2 は条件に合わず、if の外で海の図鑑: 2冊を返します。次の 0 は条件に合い、if の中で星の地図: 在庫なしを返します。最後の 5 は外側で森の手紙: 5冊を返します。どの要素にも return があるので、undefined は入りません。

</details>
