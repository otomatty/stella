---
sourceRefs: [SRC-typescriptbook-values-types-variables-tuple, SRC-typescriptbook-values-types-variables-array-destructuring-assignment-from-array, SRC-typescriptbook-functions-destructuring-assignment-parameters]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 次のコードの entry[1] の型はどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t1-tuple-type, t2-array-destructuring -->

課題と同じく、`strict: true` と `noUncheckedIndexedAccess: true` の設定です。

```ts
// 題名と貸出回数を持つ本の型を定義する
type Book = { title: string; loans: number };
// 本から題名と貸出回数の組を作る関数
function toEntry(book: Book): [string, number] {
  // 題名、貸出回数の順に並べて返す
  return [book.title, book.loans];
}
// 本から作った組を受け取る
const entry = toEntry({ title: "海の図鑑", loans: 12 });
// 二つ目の値を表示する
console.log(entry[1]);
```

- A. `string`
- B. `number`
- C. `number | undefined`

<details>
<summary>解答</summary>

**B** — 関数は題名、貸出回数の順に値を返します。entry の型は戻り値の型と同じ `[string, number]` です。位置 1 は二つ目なので、値は 12、型は number になります。タプルで存在する位置が決まっているため、undefined は付きません。

</details>

### Q2. 二つの console.log が表示する値の組はどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t2-array-destructuring -->

```ts
// 題名と貸出回数の組を用意する
const entry: [string, number] = ["星の地図", 7];
// 一つ目と二つ目を、名前を付けて取り出す
const [bookTitle, total] = entry;
// 二つ目から取り出した値を表示する
console.log(total);
// 一つ目から取り出した値を表示する
console.log(bookTitle);
```

- A. 文字列の `"星の地図"` と数値の `7`
- B. 文字列の `"total"` と文字列の `"bookTitle"`
- C. 数値の `7` と文字列の `"星の地図"`

<details>
<summary>解答</summary>

**C** — entry の一つ目は「星の地図」、二つ目は 7 です。分割代入で bookTitle に一つ目、total に二つ目が入ります。表示は total が先なので 7、そのあとに bookTitle の「星の地図」が出ます。値の対応は変数名ではなく、分割代入の並び順で決まります。

</details>

### Q3. 次のコードは「星の地図は7回貸し出されました」と表示します。
<!-- kind: boolean; skills: devlab-ts-ch02; topic: t3-parameter-destructuring -->

```ts
// 題名と貸出回数を、引数の位置で取り出す関数
function describeEntry([title, loans]: [string, number]): string {
  // 取り出した値を案内文にして返す
  return `${title}は${loans}回貸し出されました`;
}
// 一つの組を渡して、案内文を表示する
console.log(describeEntry(["星の地図", 7]));
```

- A. 正しい
- B. 誤り

<details>
<summary>解答</summary>

**A** — 呼び出しでは一つのタプルを渡しています。関数の引数の位置で、一つ目の「星の地図」が title、二つ目の 7 が loans に入ります。return がこの二つを埋め込んだ案内文を返し、console.log が表示します。

</details>

### Q4. 要素の個数と、それぞれの位置の型を決めた配列を何と呼びますか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t1-tuple-type -->

- A. タプル
- B. 型エイリアス
- C. オブジェクトリテラル

<details>
<summary>解答</summary>

**A** — 「要素の個数と、それぞれの位置の型を決めた配列」をタプルと呼びます。型エイリアスは型に名前を付けたもので、オブジェクトリテラルはプロパティ名と値を書く形です。

</details>
