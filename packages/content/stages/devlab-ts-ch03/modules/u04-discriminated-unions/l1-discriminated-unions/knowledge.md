---
sourceRefs: [SRC-typescriptbook-values-types-variables-discriminated-union, SRC-typescriptbook-statements-control-flow-analysis-and-type-guard, SRC-typescriptbook-statements-switch, SRC-mdn-js-math-pi]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. LibraryItem の引数で、種類を確かめる前に読めるプロパティはどれですか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t1-tagged-objects -->

```ts
// 本はページ数、DVDは再生時間を持つ
type LibraryItem = { kind: "book"; pages: number } | { kind: "dvd"; minutes: number };
// 本の記録から種類を表示する
const bookItem: LibraryItem = { kind: "book", pages: 96 };
// 資料の種類を表示する
console.log(bookItem.kind);
// => "book"
```

- A. `kind`
- B. `pages`
- C. `minutes`

<details>
<summary>解答</summary>

**A** — kind は両方の形にあります。pages は本だけ、minutes はDVDだけなので、先に種類を確かめます。

</details>

### Q2. itemCaption の最後で item.minutes を読める理由はどれですか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t2-narrow-by-kind -->

```ts
// 本はページ数、DVDは再生時間を持つ
type LibraryItem = { kind: "book"; pages: number } | { kind: "dvd"; minutes: number };
// 本の場合は、この分岐で関数を終える
function itemCaption(item: LibraryItem): string {
  // 本ならページ数を使って関数を終える
  if (item.kind === "book") {
    return `${item.pages}ページ`;
  }
  // 残ったDVDの再生時間を使う
  return `${item.minutes}分`;
}
// DVDの案内を確かめる
console.log(itemCaption({ kind: "dvd", minutes: 40 }));
// => "40分"
```

- A. 本にも `minutes` が追加されるから
- B. 本の場合は先に `return` し、DVDだけが残るから
- C. 文字列を返す関数では、どのプロパティも読めるから

<details>
<summary>解答</summary>

**B** — 本の分岐で関数が終わるため、最後の return に進むのはDVDの場合だけです。

</details>

### Q3. 戻り値が string の関数で、switch の後ろに return が要らないのはどの場合ですか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t3-switch -->

引数の `kind` は `"book" | "dvd"` です。

- A. `case "book"` だけが値を返す場合
- B. 最初の `case` に `console.log` がある場合
- C. `"book"` と `"dvd"` の両方の `case` が文字列を `return` する場合

<details>
<summary>解答</summary>

**C** — 全候補が値を返せば、値を返さずに末尾へ進む道がありません。一つでも候補が抜けると、その条件を満たしません。

</details>

### Q4. 円周率を数値として読み、半径0.6の閲覧机の周囲を計算する式はどれですか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t4-math-pi -->

半径を表す `radius` は `number` です。

- A. `2 * Math.PI * radius`
- B. `2 * Math.PI() * radius`
- C. `Math.PI + radius`

<details>
<summary>解答</summary>

**A** — Math.PI は数値のプロパティです。直径の 2 * radius に円周率を掛けます。

</details>

### Q5. DVDの新しい記録を LibraryItem として返せる形はどれですか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t5-return-tagged -->

```ts
// 本はページ数、DVDは再生時間を持つ
type LibraryItem = { kind: "book"; pages: number } | { kind: "dvd"; minutes: number };
// 本の記録から種類を表示する
const bookItem: LibraryItem = { kind: "book", pages: 96 };
// 資料の種類を表示する
console.log(bookItem.kind);
// => "book"
```

- A. `{ kind: "dvd", pages: 80 }`
- B. `{ kind: "dvd", minutes: 80 }`
- C. `{ minutes: 80 }`

<details>
<summary>解答</summary>

**B** — DVDの形には kind: "dvd" と minutes が必要です。pages は本の形のプロパティです。

</details>

### Q6. found の型を両方とも boolean にせず、true と false に分ける理由はどれですか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t6-boolean-tag -->

```ts
// 見つかったときだけ棚の場所を持つ
type ShelfSearch = { found: true; shelf: string } | { found: false; reason: string };
// 見つかった記録の棚を表示する
const located: ShelfSearch = { found: true, shelf: "入口の棚" };
// 見つかった棚の場所を表示する
console.log(located.shelf);
// => "入口の棚"
```

- A. `boolean` では `if` を書けないから
- B. `true` と `false` が文字列になるから
- C. 真偽値と、それに対応するオブジェクトの形を型で結び付けるため

<details>
<summary>解答</summary>

**C** — found が true と分かれば shelf のある形に、false と分かれば reason のある形に絞れるようにします。

</details>

### Q7. 共通のプロパティの値で形を区別できる型を何と呼びますか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t1-tagged-objects -->

- A. 判別可能なユニオン型
- B. インデックスシグネチャ
- C. タプル

<details>
<summary>解答</summary>

**A** — 「共通のプロパティの値で形を区別できる型」を判別可能なユニオン型と呼びます。インデックスシグネチャはキーと値の型を決め、タプルは要素の個数と位置ごとの型を決めます。

</details>
