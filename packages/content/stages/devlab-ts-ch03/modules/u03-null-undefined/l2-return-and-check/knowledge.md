---
sourceRefs: [SRC-typescriptbook-values-types-variables-undefined-vs-null, SRC-typescriptbook-values-types-variables-union, SRC-typescriptbook-statements-control-flow-analysis-and-type-guard, SRC-typescriptbook-values-types-variables-array-readonly-array, SRC-typescriptbook-values-types-variables-array-array-operations, SRC-typescriptbook-builtin-api-date, SRC-mdn-js-date-to-isostring, SRC-typescriptbook-values-types-variables-object-optional-chaining]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. indexOf() の結果を null に変えて返すべき場合はどれですか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t1-return-null -->

- A. 結果が -1 のとき
- B. 結果が0のとき
- C. 結果が数値のときすべて

<details>
<summary>解答</summary>

**A** — -1は見つからなかった印です。0は先頭の位置なので、数値の結果として残します。

</details>

### Q2. `shelfCode: string | null | undefined` から null だけを除いた場所に残る型はどれですか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t2-check-both -->

- A. string
- B. `string | undefined`
- C. undefinedだけ

<details>
<summary>解答</summary>

**B** — nullを除いても undefined は残ります。文字列の操作を使うには、そちらも確かめます。

</details>

### Q3. 文字列と undefined を要素として並べた、読み取り専用の配列の型はどれですか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t3-union-array -->

- A. `readonly string[] | undefined`
- B. `readonly string[]`
- C. `readonly (string | undefined)[]`

<details>
<summary>解答</summary>

**C** — 1要素の型をかっこでまとめてから [] を付けます。配列全体が undefined になる型とは区別します。

</details>

### Q4. `new Date("2026-12-01T01:00:00+09:00")` に `toISOString().slice(0, 10)` を使うと、どの日付になりますか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t4-date-text -->

- A. UTCの日付 `"2026-11-30"`
- B. 入力に見える日付 `"2026-12-01"`
- C. 実行した日の日本の日付

<details>
<summary>解答</summary>

**A** — UTCにすると9時間前の2026年11月30日16時です。toISOString() はUTCで文字列を作るので、先頭10文字もUTCの日付です。

</details>

