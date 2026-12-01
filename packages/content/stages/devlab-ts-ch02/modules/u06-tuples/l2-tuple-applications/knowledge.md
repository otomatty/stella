---
sourceRefs: [SRC-typescriptbook-values-types-variables-array-destructuring-assignment-from-array, SRC-typescriptbook-functions-destructuring-assignment-parameters, SRC-typescriptbook-values-types-variables-tuple]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 次のコードが表示する配列はどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t1-split -->

```ts
// 段の番号がない棚のラベルを用意する
const label = "A";
// ハイフンで分けた結果を表示する
console.log(label.split("-"));
```

- A. `[]`
- B. `["A"]`
- C. `["A", "なし"]`

<details>
<summary>解答</summary>

**B** — label には「A」が入っています。split に渡したハイフンはこの文字列にないので、分かれません。元の「A」が一つの要素として入った配列を返します。split だけで「なし」が足されることはありません。

</details>

### Q2. 表示される値と、level の型の組はどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t2-destructuring-default -->

課題と同じく、`strict: true` と `noUncheckedIndexedAccess: true` の設定です。

```ts
// 段の番号がない棚のラベルを用意する
const label = "A";
// 要素がなければ「なし」を入れて取り出す
const [shelf = "なし", level = "なし"] = label.split("-");
// 棚と段を一つの文字列にして表示する
console.log(`${shelf} / ${level}`);
```

- A. `"A / なし"`、型は `string`
- B. `"なし / なし"`、型は `string`
- C. `"A / undefined"`、型は `string | undefined`

<details>
<summary>解答</summary>

**A** — split の結果は `["A"]` です。一つ目があるので shelf には「A」が入ります。二つ目はないので level に既定値の「なし」が入り、表示は「A / なし」になります。既定値が文字列なので、level の型は string です。既定値がなければ、配列から取り出した変数には undefined の可能性が残ります。

</details>

### Q3. 関数の中の rows の型と、表示される配列の組はどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t3-arrow-return-type -->

```ts
// 題名から、題名と文字数の組の配列を返す関数
function withLengths(titles: readonly string[]): [string, number][] {
  // アロー関数が返す組の型を指定する
  const rows = titles.map((title): [string, number] => [title, title.length]);
  // 作った一覧を返す
  return rows;
}
// 二冊の題名と文字数を表示する
console.log(withLengths(["海の図鑑", "川の音"]));
```

- A. `[string, number]`、`["海の図鑑", 4]`
- B. `[string, number][]`、`[["海の図鑑", 3], ["川の音", 4]]`
- C. `[string, number][]`、`[["海の図鑑", 4], ["川の音", 3]]`

<details>
<summary>解答</summary>

**C** — titles に二冊の題名が入ります。map が最初の題名を渡すと、アロー関数は「海の図鑑」と文字数 4 の組を返します。次は「川の音」と文字数 3 の組です。戻り値の型に `[string, number]` を書いた関数で各要素を作るので、rows はその組の配列 `[string, number][]` になります。その配列を返して表示します。

</details>

### Q4. 分割代入で、取り出した値が undefined のときに使う値を何と呼びますか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t2-destructuring-default -->

- A. 戻り値
- B. 既定値
- C. 添字

<details>
<summary>解答</summary>

**B** — 「取り出した値が undefined のときに使う値」を既定値と呼びます。戻り値は関数が返す値で、添字は要素の位置を指定する番号です。

</details>
