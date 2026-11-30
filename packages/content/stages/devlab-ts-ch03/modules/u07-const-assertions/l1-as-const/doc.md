---
sourceRefs: [SRC-typescriptbook-values-types-variables-const-assertion, SRC-mdn-js-array-some]
---

# レッスン7-1 値を候補のまま扱う

## このレッスンの目標

- [ ] as const を付けた配列やオブジェクトの型を説明できる
- [ ] some で入力が候補にあるかを調べられる

## 7-1-1 配列に as const を付ける

> **配列リテラルに as const を付けると、各要素の値を保った読み取り専用のタプルになります。**

図書室の棚を「絵本」「図鑑」の順で決めました。先頭が絵本だという情報を、型を調べたときにも確認したいところです。

`const` だけでは、配列の要素の書き換えは制限されません。`const shelves = ["絵本", "図鑑"];` の型は `string[]` になります。配列リテラルのあとに `as const` を付けると、型は `readonly ["絵本", "図鑑"]` になります。値と順番が型に残り、読み取り専用として扱えます。

```ts
// 棚の候補を順番も含めて定義する
const SHELVES = ["絵本", "図鑑"] as const;
// 先頭の型が文字列全体でなく「絵本」になっていることを確かめる
const firstShelf: "絵本" = SHELVES[0];
// 実際の値を表示する
console.log(firstShelf);
// => "絵本"
```

次は型が合わない例です。

```ts
// 棚の候補を順番も含めて定義する
const SHELVES = ["絵本", "図鑑"] as const;
// 同じ値であっても要素を書き換える代入はできない
SHELVES[0] = "絵本";
// エラー: Cannot assign to '0' because it is a read-only property.
```

`readonly` の要素には代入できません。`as const` は型検査で書き換えを制限します。実行時に配列を凍結する操作ではありません。数値の配列や、文字列と数値を並べた配列リテラルにも同じ書き方を使えます。

このあと、q07 の問1を解きます。

## 7-1-2 オブジェクトに as const を付ける

> **オブジェクトリテラルに as const を付けると、プロパティが読み取り専用になり、値がリテラル型に保たれます。**

短期貸出は7日、長期貸出は14日と決めました。設定の値を、コードの途中で書き換えないようにしたい場面です。

この `LOAN_DAYS` の型は `{ readonly short: 7; readonly long: 14 }` です。`short` は単なる `number` ではなく `7`、`long` は `14` になります。`as const` がないと、これらの値の型は `number` です。文字列や真偽値のプロパティでも、同じようにリテラル型を保ちます。

```ts
// 貸出区分ごとの日数を定義する
const LOAN_DAYS = { short: 7, long: 14 } as const;
// short の型が 7 であることを確かめる
const shortDays: 7 = LOAN_DAYS.short;
// 貸出日数を表示する
console.log(shortDays);
// => 7
```

次は型が合わない例です。

```ts
// 貸出区分ごとの日数を定義する
const LOAN_DAYS = { short: 7, long: 14 } as const;
// 貸出日数を書き換えようとする
LOAN_DAYS.short = 7;
// エラー: Cannot assign to 'short' because it is a read-only property.
```

同じ `7` を代入する場合でも、読み取り専用のプロパティには代入できません。ここでも制限するのは型としての書き換えで、実行時にオブジェクトを凍結するわけではありません。

このあと、q07 の問2〜問8を解きます。配列の問題では 7-1-1 の書き方も使います。

## 7-1-3 as const の配列に文字列があるかを調べる

> **some で各候補と入力を比べると、一つでも一致したときに true を返せます。**

棚の入力欄には、候補以外の文字列も届きます。「絵本」「図鑑」のどちらかと一致しているかを調べたいところです。

`some` は、渡した関数の結果が真になる要素が一つでもあれば `true` を返します。ここでは `shelf === text` を使い、各候補を入力文字列と比較します。一致する要素がなければ `false` です。

```ts
// 棚の候補を順番も含めて定義する
const SHELVES = ["絵本", "図鑑"] as const;
// 自由な文字列が棚の候補にあるか調べる
function isLibraryShelf(text: string): boolean {
  // 候補を一つずつ入力と比べる
  return SHELVES.some((shelf) => shelf === text);
}
// 一致する場合としない場合を表示する
console.log(isLibraryShelf("図鑑"), isLibraryShelf("雑誌"));
// => true false
```

次は型が合わない例です。

```ts
// 棚の候補を順番も含めて定義する
const SHELVES = ["絵本", "図鑑"] as const;
// includes に自由な文字列を渡そうとする
function includesLibraryShelf(text: string): boolean {
  return SHELVES.includes(text);
  // エラー: Argument of type 'string' is not assignable to parameter of type '"図鑑" | "絵本"'.
}
```

この配列の `includes` が受け取る型は `"絵本" | "図鑑"` です。自由な `string` は渡せません。`some` なら要素と入力を比較できます。ただし、この関数の戻り値は `boolean` です。呼び出し元の `text` の型を棚の候補へ変える関数ではありません。

このあと、q07 の問9を解きます。

## もっと知りたい人へ

- [サバイバルTypeScript: constアサーション「as const」](https://typescriptbook.jp/reference/values-types-variables/const-assertion)
- [MDN: Array.prototype.some()](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/Array/some)

説明とコード例は教材用に作成しています。

[知識問題で確かめる](knowledge.md)
