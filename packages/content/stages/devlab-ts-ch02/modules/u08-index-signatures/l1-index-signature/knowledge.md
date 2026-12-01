---
sourceRefs: [SRC-typescriptbook-values-types-variables-object-index-signature]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 次のコードで、型に合わない値はどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t1-index-signature -->

```ts
// 冊数に文字列を入れて、型を確かめる
const wrongValue: { [title: string]: number } = { 海の図鑑: "2冊" };
```

- A. キーの `海の図鑑`
- B. 値の `"2冊"`
- C. 型に合わない値はない

<details>
<summary>解答</summary>

**B** — 型の角かっこはキーを文字列に、コロンの後ろは値を数値に決めています。海の図鑑というキーは使えますが、右側の `"2冊"` は文字列です。`Type 'string' is not assignable to type 'number'.` というエラーになります。

</details>

### Q2. 二つの console.log が表示する値の組はどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t2-read-by-key -->

```ts
// 題名ごとの在庫を用意する
const stock: { [title: string]: number } = { 海の図鑑: 2, 星の地図: 0, 森の手紙: 5 };
// 未登録の題名を用意する
const title = "川の音";
// その題名の値を表示する
console.log(stock[title]);
// 代わりの値を補って表示する
console.log(stock[title] ?? 0);
```

- A. `0` と `0`
- B. `undefined` と `undefined`
- C. `undefined` と `0`

<details>
<summary>解答</summary>

**C** — stock に川の音はありません。title に川の音を入れ、角かっこで取り出すと undefined になります。最初はそのまま表示します。次は `?? 0` が undefined を 0 に補うので、0 を表示します。

</details>

### Q3. 二つの console.log が表示するオブジェクトの組はどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t3-computed-key -->

```ts
// 登録する題名を用意する
const title = "川の音";
// キーを名前のまま書いた結果を表示する
console.log({ title: 1 });
// キーを角かっこで囲んだ結果を表示する
console.log({ [title]: 1 });
```

- A. `{ title: 1 }` と `{ 川の音: 1 }`
- B. どちらも `{ 川の音: 1 }`
- C. どちらも `{ title: 1 }`

<details>
<summary>解答</summary>

**A** — 最初に title へ川の音を入れます。次の行は角かっこがないので、キーは title という名前です。最後の行は角かっこで変数の値を使うので、キーは川の音になります。値はどちらも 1 です。

</details>

### Q4. インデックスシグネチャの説明として正しいものはどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t1-index-signature -->

- A. キーの名前を決めずに、キーと値の型だけを書く形です。
- B. 要素の個数と、それぞれの位置の型を決めた配列です。
- C. 型に名前を付けたものです。

<details>
<summary>解答</summary>

**A** — インデックスシグネチャは「キーの名前を決めずに、キーと値の型だけを書きます」。B はタプル、C は型エイリアスの説明です。

</details>
