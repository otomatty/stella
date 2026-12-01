---
sourceRefs: [SRC-typescriptbook-values-types-variables-array-array-operations, SRC-typescriptbook-values-types-variables-array-spread-syntax-for-array, SRC-typescriptbook-values-types-variables-array-readonly-array]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 最後の console.log が表示する配列はどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t1-copy-then-sort -->

```ts
// 書き換えられる一覧を用意する
const titles = ["星の地図", "海の図鑑", "森の手紙"];
// 元の一覧を並べ替え、戻り値を受け取る
const sorted = titles.sort();
// 元の一覧を表示する
console.log(titles);
```

- A. `["星の地図", "海の図鑑", "森の手紙"]`
- B. `["星の地図", "森の手紙", "海の図鑑"]`
- C. `["海の図鑑", "星の地図", "森の手紙"]`

<details>
<summary>解答</summary>

**B** — titles は string[] です。sort() は文字コード順に並べ替え、同じ配列を返します。戻り値を sorted に入れてもコピーは作られません。最後に titles を表示すると、並べ替え後の「星の地図」「森の手紙」「海の図鑑」の順になります。

</details>

### Q2. 二つの console.log が表示する配列の組はどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t2-compare-function -->

```ts
// 月ごとの貸出冊数を用意する
const counts: readonly number[] = [10, 9, 100];
// コピーを、比較関数なしで並べ替えて表示する
console.log([...counts].sort());
// 別のコピーを、数の小さい順に並べ替えて表示する
console.log([...counts].sort((a, b) => a - b));
```

- A. `[9, 10, 100]` と `[9, 10, 100]`
- B. `[10, 100, 9]` と `[100, 10, 9]`
- C. `[10, 100, 9]` と `[9, 10, 100]`

<details>
<summary>解答</summary>

**C** — 最初の sort() は数を文字列として比べるので、10、100、9 の順です。次は counts から別のコピーを作り、差を返して数の大小を比べます。a - b が負になる小さい数が前に来るので、9、10、100 の順です。元の counts はどちらの行でも変わりません。

</details>

### Q3. 最後の表示では、元の titles も `["森の手紙", "星の地図", "海の図鑑"]` になります。
<!-- kind: boolean; skills: devlab-ts-ch02; topic: t3-reverse -->

```ts
// 元の返却順の一覧を用意する
const titles: readonly string[] = ["海の図鑑", "星の地図", "森の手紙"];
// コピーを逆順にする
const recentFirst = [...titles].reverse();
// 元の一覧を表示する
console.log(titles);
```

- A. 正しい
- B. 誤り

<details>
<summary>解答</summary>

**B** — titles は最初に三冊の返却順を持ちます。次の行は、新しい配列を作ってから、そのコピーを逆順にします。変わるのは recentFirst の並びです。最後に表示する titles は「海の図鑑」「星の地図」「森の手紙」の順のままです。

</details>

### Q4. 最後の console.log が表示する配列はどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t4-assign-by-index -->

```ts
// 元の題名を用意する
const titles: readonly string[] = ["海の図鑑", "星の地図"];
// 先頭の題名を取り出す
const first = titles[0];
// 書き換えるためのコピーを作る
const copied = [...titles];
// 題名がある場合だけ書き込む
if (first !== undefined) {
  // コピーの二冊目にも、元の先頭の題名を入れる
  copied[1] = first;
}
// コピーを表示する
console.log(copied);
```

- A. `["海の図鑑", "海の図鑑"]`
- B. `["星の地図", "海の図鑑"]`
- C. `["海の図鑑", "星の地図"]`

<details>
<summary>解答</summary>

**A** — first は「海の図鑑」です。コピー直後は元と同じ二冊ですが、first が undefined ではないので if の中へ進みます。位置 1 に first を代入するため、二冊目も「海の図鑑」になります。位置 0 には代入していないので、二冊の入れ替えにはなりません。

</details>

### Q5. 次のコードが表示する配列はどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t5-array-from -->

```ts
// 席の数だけ空き状況を作る関数
function emptySeats(seats: number): string[] {
  // 指定の長さで、各要素を「空き」にする
  return Array.from({ length: seats }, () => "空き");
}
// 四席ぶんの一覧を表示する
console.log(emptySeats(4));
```

- A. `["空き"]`
- B. `["空き空き空き空き"]`
- C. `["空き", "空き", "空き", "空き"]`

<details>
<summary>解答</summary>

**C** — 呼び出しで seats に 4 が入ります。length にはその 4 を指定するので、配列の長さは 4 です。各要素を作る関数が毎回「空き」を返し、四つの文字列が別々の要素として並びます。

</details>

### Q6. 二つの console.log が表示する配列の組はどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t6-object-array -->

```ts
// 本の型を定義する
type Book = { title: string; pages: number };
// 返却順に本の一覧を用意する
const books: readonly Book[] = [
  // 最初に返ってきた本
  { title: "海の図鑑", pages: 240 },
  // 二番目に返ってきた本
  { title: "星の地図", pages: 120 },
  // 三番目に返ってきた本
  { title: "森の手紙", pages: 180 },
];
// コピーをページ数の少ない順に並べる
const sorted = [...books].sort((a, b) => a.pages - b.pages);
// 並べ替えた題名を表示する
console.log(sorted.map((book) => book.title));
// 元の題名の並びを表示する
console.log(books.map((book) => book.title));
```

- A. どちらも `["星の地図", "森の手紙", "海の図鑑"]`
- B. `["星の地図", "森の手紙", "海の図鑑"]` と `["海の図鑑", "星の地図", "森の手紙"]`
- C. `["海の図鑑", "森の手紙", "星の地図"]` と `["海の図鑑", "星の地図", "森の手紙"]`

<details>
<summary>解答</summary>

**B** — 元の books は 240、120、180 ページの順です。コピーに対して pages の差で並べ替えると、120、180、240 ページの順になります。最初の map はその順に題名を取り出します。元の books は並べ替えていないので、次の map は返却順の題名を取り出します。

</details>

### Q7. sort に渡す比較関数の説明として正しいものはどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t2-compare-function -->

- A. 要素を一つずつ受け取り、新しい配列に並べる値を返す関数です。
- B. 二つの要素を受け取って並ぶ順を決める関数です。
- C. 要素を一つずつ受け取り、新しい配列に残すかを真偽値で返す関数です。

<details>
<summary>解答</summary>

**B** — 比較関数は「二つの要素を受け取って並ぶ順を決める関数」です。A は `map` に渡す関数、C は `filter` に渡す関数の説明です。

</details>
