---
sourceRefs: [SRC-typescriptbook-type-reuse-typeof-type-operator, SRC-typescriptbook-values-types-variables-const-assertion, SRC-typescriptbook-type-reuse-indexed-access-types, SRC-typescriptbook-type-reuse-keyof-type-operator, SRC-typescriptbook-values-types-variables-array-readonly-array]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. type Shelves = typeof SHELVES; の typeof は何を表しますか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t1-typeof-type -->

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

- A. 実行時の文字列 "object"
- B. SHELVES の要素数
- C. 定数 SHELVES の型

<details>
<summary>解答</summary>

**C** — 型を書く位置では値の型を参照します。console.log(typeof SHELVES) の実行時の操作とは役割が違います。

</details>

### Q2. (typeof SHELVES)[number] の [number] は何をしていますか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t2-element-type -->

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

- A. 実行時に number という変数の位置を読む
- B. 配列の型から要素の型を参照する
- C. 配列の要素をすべて数値に変える

<details>
<summary>解答</summary>

**B** — 型を参照する書き方です。配列に対して実行される処理ではありません。

</details>

### Q3. keyof typeof LOAN_DAYS が表す型はどれですか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t3-keyof -->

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

- A. 7 | 14
- B. "short" | "long"
- C. readonly [7, 14]

<details>
<summary>解答</summary>

**B** — keyof はキーから型を作ります。日数そのものの型ではありません。

</details>

### Q4. 読み取り専用の SHELVES を元に、Shelf[] を返す書き方はどれですか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t4-copy-readonly -->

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

- A. return SHELVES;
- B. return typeof SHELVES;
- C. return [...SHELVES];

<details>
<summary>解答</summary>

**C** — 新しい配列を作って返せば、元の配列を残して編集できます。要素の候補の型は保たれます。

</details>

### Q5. as const の LOAN_DAYS から LOAN_DAYS[kind] を返し、戻り値の型注釈を書かない関数の戻り値の型はどれですか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t5-inferred-literal -->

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

- A. 7 | 14
- B. string
- C. boolean

<details>
<summary>解答</summary>

**A** — kind が short | long なので、対応する値の候補 7 | 14 が戻り値の型になります。

</details>

### Q6. keyof の説明として正しいものはどれですか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t3-keyof -->

- A. 値の持つ型を参照する型演算子です。
- B. 型とキーの型を指定して、その位置の型を参照する書き方です。
- C. オブジェクトの型からキーの型を作る型演算子です。

<details>
<summary>解答</summary>

**C** — `keyof` は「オブジェクトの型からキーの型を作る型演算子」です。A は型を書く位置の `typeof`、B はインデックスアクセス型の説明です。

</details>

### Q7. 型[キーの型] で、その位置の型を参照する書き方を何と呼びますか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t2-element-type -->

- A. keyof 型演算子
- B. typeof 型演算子
- C. インデックスアクセス型

<details>
<summary>解答</summary>

**C** — 「型[キーの型] で、その位置の型を参照する書き方」がインデックスアクセス型です。`keyof` はキーの型を作り、型を書く位置の `typeof` は値の持つ型を参照します。

</details>
