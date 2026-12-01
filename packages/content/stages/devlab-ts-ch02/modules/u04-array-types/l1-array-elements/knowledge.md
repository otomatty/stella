---
sourceRefs: [SRC-typescriptbook-values-types-variables-array-type-annotation-of-array, SRC-typescriptbook-values-types-variables-array-readonly-array, SRC-typescriptbook-values-types-variables-array-how-to-loop-an-array]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 次のコードを型の確認後に実行した結果はどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t1-readonly-array -->

```ts
// 題名の配列を受け取って、新着の案内文を返す関数
function arrivalText(titles: readonly string[]): string {
  // 配列の長さを案内文に埋め込んで返す
  return `新着は${titles.length}冊です`;
}
// 新着の本の題名を用意する
const titles = ["海の図鑑", "山の図鑑", "星の図鑑"];
// 題名の配列を渡して、案内文を表示する
console.log(arrivalText(titles));
```

- A. `string[]` の配列は渡せないため、型のエラーになる
- B. `"新着は3冊です"` と表示する
- C. 読み取り専用の配列では長さを読めないため、型のエラーになる

<details>
<summary>解答</summary>

**B** — `string[]` の配列も、`readonly string[]` の引数に渡せます。関数の中では `length` を読み取れるので、3 冊という案内文を返します。

</details>

### Q2. 次のコードが表示する値の順番はどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t2-array-for-of -->

```ts
// 3 日間の貸出冊数を用意する
const counts = [12, 8, 15];
// 合計を 0 から始める
let total = 0;
// 貸出冊数を先頭から 1 つずつ取り出す
for (const count of counts) {
  // 取り出した冊数を合計に足す
  total += count;
  // 足したあとの合計を表示する
  console.log(total);
}
```

- A. `12`、`8`、`15`
- B. `0`、`12`、`20`
- C. `12`、`20`、`35`

<details>
<summary>解答</summary>

**C** — `count` には `12`、`8`、`15` の順に要素が入ります。表示するのは、各要素を足したあとの `total` です。最初は `12`、次は `12 + 8` で `20`、最後は `20 + 15` で `35` になります。

</details>

### Q3. 次のコードが表示する値の組み合わせはどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t3-array-index -->

```ts
// 先頭の題名か、新着がないときの案内文を返す関数
function firstTitle(titles: readonly string[]): string {
  // 先頭の要素が無いときは、代わりの案内文を返す
  return titles[0] ?? "新着はありません";
}
// 新着の本の題名を用意する
const titles = ["海の図鑑", "山の図鑑", "星の図鑑"];
// 3 冊の配列を渡して、結果を表示する
console.log(firstTitle(titles));
// 空の配列を渡して、結果を表示する
console.log(firstTitle([]));
```

- A. 1 回目は `"海の図鑑"`、2 回目は `"新着はありません"`
- B. 1 回目は `"山の図鑑"`、2 回目は `"新着はありません"`
- C. 1 回目は `"海の図鑑"`、2 回目は `undefined`

<details>
<summary>解答</summary>

**A** — 番号は `0` から始まるので、`titles[0]` は先頭の題名です。空の配列ではその位置に要素がなく、取り出した値が `undefined` になります。そのときは `??` の右に書いた `"新着はありません"` を返します。

</details>

### Q4. 配列に並んだ値の 1 つ 1 つを何と呼びますか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t2-array-for-of -->

- A. 添字
- B. 要素
- C. 戻り値

<details>
<summary>解答</summary>

**B** — 「配列に並んだ値の 1 つ 1 つ」を要素と呼びます。添字は位置を指定する番号で、戻り値は関数が返す値です。

</details>

### Q5. 読み取り専用の配列の説明として正しいものはどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t1-readonly-array -->

- A. 配列の型の前に readonly を付け、書き換えを制限した配列です。
- B. const で宣言し、変数への再代入だけを制限した配列です。
- C. number[] の型で、数値だけを並べた配列です。

<details>
<summary>解答</summary>

**A** — 配列では「型の前に付けて readonly string[] と書きます」。B は変数への再代入の制限、C は要素の型の指定で、配列の書き換えを制限する指定ではありません。

</details>
