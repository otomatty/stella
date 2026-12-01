---
sourceRefs: [SRC-typescriptbook-values-types-variables-const-assertion, SRC-mdn-js-array-some]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. const SHELVES = ["絵本", "図鑑"] as const; の型はどれですか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t1-array-as-const -->

```ts
// 棚の候補を順番も含めて定義する
const SHELVES = ["絵本", "図鑑"] as const;
// 先頭の型が文字列全体でなく「絵本」になっていることを確かめる
const firstShelf: "絵本" = SHELVES[0];
// 実際の値を表示する
console.log(firstShelf);
// => "絵本"
```

- A. string[]
- B. readonly ["絵本", "図鑑"]
- C. number[]

<details>
<summary>解答</summary>

**B** — 要素ごとの値がリテラル型として残り、読み取り専用のタプルになります。

</details>

### Q2. { short: 7, long: 14 } as const の short について、正しい説明はどれですか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t2-object-as-const -->

```ts
// 貸出区分ごとの日数を定義する
const LOAN_DAYS = { short: 7, long: 14 } as const;
// short の型が 7 であることを確かめる
const shortDays: 7 = LOAN_DAYS.short;
// 貸出日数を表示する
console.log(shortDays);
// => 7
```

- A. 型は number で、自由に代入できる
- B. 型は 7 で、読み取り専用になる
- C. 型は string になる

<details>
<summary>解答</summary>

**B** — 数値のリテラル型 7 が保たれ、readonly のプロパティになります。

</details>

### Q3. some((shelf) => shelf === text) が true を返す条件はどれですか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t3-some -->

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

- A. すべての候補が text と等しい
- B. 最初の候補だけが text と等しい
- C. 候補のうち一つでも text と等しい

<details>
<summary>解答</summary>

**C** — 比較が true になる要素が一つあれば some は true を返します。すべて不一致なら false です。

</details>
