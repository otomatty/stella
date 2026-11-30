---
sourceRefs: [SRC-typescriptbook-type-reuse-typeof-type-operator, SRC-typescriptbook-values-types-variables-const-assertion, SRC-typescriptbook-type-reuse-indexed-access-types, SRC-typescriptbook-type-reuse-keyof-type-operator, SRC-typescriptbook-values-types-variables-array-readonly-array]
---

# レッスン7-2 値から型を作る

## このレッスンの目標

- [ ] 定数の型・要素・キーから必要な型を作れる
- [ ] 読み取り専用の配列をコピーして返せる
- [ ] 戻り値にリテラル型の候補が推論される理由を説明できる

## 7-2-1 定数の型を型の位置で参照する

> **型を書く位置の typeof SHELVES は、定数 SHELVES の型を参照します。**

棚の定数と同じ型を、別の変数にも使いたい場面です。定数の内容と同じ型を手で書くと、変更時に直し忘れるかもしれません。

`type Shelves = typeof SHELVES;` の `typeof` は、値の持つ型を参照する型演算子です。この例の `Shelves` は `readonly ["絵本", "図鑑"]` になります。1-1-2 で使った実行時の `typeof` は、`"string"` などの文字列を返しました。型の位置にある `typeof` は実行されず、文字列も返しません。

```ts
// 棚の候補を順番も含めて定義する
const SHELVES = ["絵本", "図鑑"] as const;
// 定数と同じ型に名前を付ける
type Shelves = typeof SHELVES;
// 同じ型の変数で定数を受け取る
const displayShelves: Shelves = SHELVES;
// 実行時の typeof は配列に対して object を返す
console.log(displayShelves[0], typeof SHELVES);
// => "絵本" "object"
```

次は型が合わない例です。

```ts
// 棚の候補を順番も含めて定義する
const SHELVES = ["絵本", "図鑑"] as const;
// 定数の型を参照する
type Shelves = typeof SHELVES;
// 値の位置で型名を使おうとする
console.log(Shelves);
// エラー: 'Shelves' only refers to a type, but is being used as a value here.
```

`Shelves` は型名なので表示できません。値を表示するときは `SHELVES` や `displayShelves` を使います。型の `typeof` は、配列だけでなくオブジェクトの定数にも使えます。

ここでは型を参照する位置を確認します。問題は、要素の型まで読めるようになってから解きます。

## 7-2-2 配列の要素から型を作る

> **(typeof SHELVES)[number] で、定数の配列の要素を候補にした型を作れます。**

棚の候補はすでに配列に書いてあります。関数の引数にも、配列と同じ候補だけを受け取る型を使いたいところです。

`型[キーの型]` で、その位置の型を参照する書き方がインデックスアクセス型です。`typeof SHELVES` で配列の型を参照し、`[number]` で数値の添字にある要素の型を参照します。`Shelf` は `"絵本" | "図鑑"` です。ここでの `number` は型であり、実行時に配列を読む変数ではありません。

```ts
// 棚の候補を順番も含めて定義する
const SHELVES = ["絵本", "図鑑"] as const;
// 配列の要素の候補を型にする
type Shelf = (typeof SHELVES)[number];
// 候補を受け取って棚の案内を作る
function shelfNotice(shelf: Shelf): string {
  // 候補の文字列を表示用に整える
  return shelf + "の棚";
}
// 定義された候補を渡す
console.log(shelfNotice("図鑑"));
// => "図鑑の棚"
```

次は型が合わない例です。

```ts
// 棚の候補を順番も含めて定義する
const SHELVES = ["絵本", "図鑑"] as const;
// 要素から候補の型を作る
type Shelf = (typeof SHELVES)[number];
// 配列にない候補を指定する
const selectedShelf: Shelf = "雑誌";
// エラー: Type '"雑誌"' is not assignable to type '"図鑑" | "絵本"'.
```

候補の追加は定数の配列に行います。`as const` がない配列から作ると、要素の型は `string` に広がります。なお、実行時に数値の添字で読む場合は、範囲外なら値がありません。`??` や `undefined` の確認を使う点は02章と同じです。

```ts
// 棚の候補を定義する
const SHELVES = ["絵本", "図鑑"] as const;
// 任意の番号を受け取り、範囲外なら表示を補う
function shelfAt(index: number): string {
  // 要素がないときは「未登録」にする
  return SHELVES[index] ?? "未登録";
}
// 有効な番号と範囲外の番号を比べる
console.log(shelfAt(1), shelfAt(5));
// => "図鑑" "未登録"
```

このあと、q07 の問10・問11を解きます。

## 7-2-3 オブジェクトのキーから型を作る

> **keyof typeof LOAN_DAYS でキーの型を作ると、そのキーで貸出日数を読めます。**

貸出区分ごとの日数はオブジェクトに書いてあります。存在しない区分を渡す間違いを、型で見つけたい場面です。

`keyof` は、オブジェクトの型からキーの型を作る型演算子です。まず `typeof LOAN_DAYS` で定数の型を参照します。その前に `keyof` を置くと、この例では `"short" | "long"` になります。その型の引数なら `LOAN_DAYS[kind]` を読めます。

```ts
// 貸出区分ごとの日数を定義する
const LOAN_DAYS = { short: 7, long: 14 } as const;
// キーの候補を貸出区分の型にする
type LoanKind = keyof typeof LOAN_DAYS;
// 存在するキーで日数を読む
function loanDuration(kind: LoanKind): number {
  // 対応する日数を返す
  return LOAN_DAYS[kind];
}
// 長期貸出の日数を表示する
console.log(loanDuration("long"));
// => 14
```

次は型が合わない例です。

```ts
// 貸出区分ごとの日数を定義する
const LOAN_DAYS = { short: 7, long: 14 } as const;
// キーから型を作る
type LoanKind = keyof typeof LOAN_DAYS;
// 存在しないキーを選ぶ
const selectedKind: LoanKind = "extended";
// エラー: Type '"extended"' is not assignable to type '"long" | "short"'.
```

`LoanKind` はキーの候補であり、値の `7 | 14` ではありません。`as const` は値のリテラル型を保つために付けています。このようなオブジェクトでは、`as const` がなくても `keyof` でキーの型は作れます。

このあと、q07 の問12〜問14を解きます。実行時の数値で配列を読む場合は、要素があるかも確かめます。

## 7-2-4 書き換えられる配列にして返す

> **[...SHELVES] でコピーすると、候補の型を保った書き換え可能な配列を返せます。**

元の棚の一覧を残したまま、表示用の配列だけ編集したい場面です。定数をそのまま渡すと、読み取り専用の制限が残ります。

`Shelf[]` は書き換え可能な配列です。読み取り専用の `SHELVES` をそのまま返すと、その型に合いません。02章で使った配列のスプレッドで、新しい配列を作って返します。要素の候補は `Shelf` のままなので、コピーしても任意の文字列を追加できるわけではありません。

```ts
// 棚の候補を順番も含めて定義する
const SHELVES = ["絵本", "図鑑"] as const;
// 候補の型を作る
type Shelf = (typeof SHELVES)[number];
// 書き換え可能なコピーを返す
function editableShelves(): Shelf[] {
  // 元の配列の要素を新しい配列へ写す
  return [...SHELVES];
}
// コピーした配列の内容を表示する
console.log(editableShelves().join("、"));
// => "絵本、図鑑"
```

次は型が合わない例です。

```ts
// 棚の候補を順番も含めて定義する
const SHELVES = ["絵本", "図鑑"] as const;
// 候補の型を作る
type Shelf = (typeof SHELVES)[number];
// 元の読み取り専用配列をそのまま返そうとする
function directShelves(): Shelf[] {
  return SHELVES;
  // エラー: The type 'readonly ["絵本", "図鑑"]' is 'readonly' and cannot be assigned to the mutable type '("図鑑" | "絵本")[]'.
}
```

呼び出し元は `Shelf[]` を受け取ると、要素の追加や置き換えができると考えます。読み取り専用の配列をそのまま渡すのは、この約束と合いません。新しい配列を作れば、元の配列を残して編集できます。

```ts
// 棚の候補を順番も含めて定義する
const SHELVES = ["絵本", "図鑑"] as const;
// 候補の型を作る
type Shelf = (typeof SHELVES)[number];
// 編集用に配列をコピーする
const displayShelves: Shelf[] = [...SHELVES];
// コピーにだけ候補を追加する
displayShelves.push("絵本");
// 元の配列とコピーの要素数を比べる
console.log(SHELVES.length, displayShelves.length);
// => 2 3
```

このあと、q07 の問15を解きます。

## 7-2-5 戻り値の型を書かずにリテラル型を返す

> **as const の定数から値を返すと、戻り値の型注釈がなくてもリテラル型の候補が推論されます。**

貸出日数は7日か14日と決まっています。関数の戻り値にも、この二つの候補を残したいところです。

この関数には戻り値の型注釈がありません。`LOAN_DAYS[kind]` が `7` または `14` なので、戻り値の型は `7 | 14` に推論されます。`: number` と注釈すれば、呼び出し元から見た戻り値の型は `number` になります。

```ts
// 貸出区分ごとの日数を定義する
const LOAN_DAYS = { short: 7, long: 14 } as const;
// 区分の候補をキーから作る
type LoanKind = keyof typeof LOAN_DAYS;
// 戻り値は 7 | 14 に推論される
function libraryLoanDays(kind: LoanKind) {
  // 候補の値をそのまま返す
  return LOAN_DAYS[kind];
}
// 実際に選ばれた値を表示する
console.log(libraryLoanDays("long"));
// => 14
```

次は型が合わない例です。

```ts
// as const を付けない日数の定数
const LOAN_DAYS = { short: 7, long: 14 };
// 値の型が number なので、戻り値も number になる
function wideLoanDays(kind: keyof typeof LOAN_DAYS) {
  return LOAN_DAYS[kind];
}
// number を 7 | 14 だけに限定された変数へ入れようとする
const chosenDays: 7 | 14 = wideLoanDays("short");
// エラー: Type 'number' is not assignable to type '7 | 14'.
```

`as const` のないオブジェクトでは、日数の型が `number` に広がります。定数に `as const` を付けることで、その値を返す関数の戻り値にも候補が残ります。表示名のような文字列の定数でも同じ仕組みを使えます。

このあと、q07 の問16〜問20と応用問題を解きます。

## もっと知りたい人へ

- [サバイバルTypeScript: typeof型演算子](https://typescriptbook.jp/reference/type-reuse/typeof-type-operator)
- [サバイバルTypeScript: constアサーション「as const」](https://typescriptbook.jp/reference/values-types-variables/const-assertion)
- [サバイバルTypeScript: インデックスアクセス型](https://typescriptbook.jp/reference/type-reuse/indexed-access-types)
- [サバイバルTypeScript: keyof型演算子](https://typescriptbook.jp/reference/type-reuse/keyof-type-operator)
- [サバイバルTypeScript: 読み取り専用の配列](https://typescriptbook.jp/reference/values-types-variables/array/readonly-array)

説明とコード例は教材用に作成しています。

[知識問題で確かめる](knowledge.md)
