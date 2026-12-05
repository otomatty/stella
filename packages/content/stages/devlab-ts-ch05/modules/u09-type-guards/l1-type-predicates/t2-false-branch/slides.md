---
sourceRefs: [SRC-typescriptlang-handbook-narrowing-20261130, SRC-typescriptlang-release-notes-5-5-20261205, SRC-typescriptbook-values-types-variables-number, SRC-mdn-js-typeof, SRC-mdn-js-string-slice, SRC-mdn-js-comparison-20261119, SRC-mdn-js-return-20261119]
id: 9-1-2
title: 偽の分岐の型を確かめる
takeaway: "型述語の判定が false なら、呼び出し側の型からその候補が外れます。"
introduces: []
requires: [型述語, 型ガード関数]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 9-1-2 偽の分岐の型を確かめる

<!-- ノート: 町の図書室で、棚の番号と文字の棚札を同じ欄で受け付けます。 -->

---

# 棚の欄には番号と文字の棚札が来る

棚を指定する欄には `number` と `string` のどちらかが入ります。
番号で扱う棚と文字の棚札で扱う棚では、表示の作り方が異なります。

<!-- ノート: 番号なら番号棚と案内します。文字の棚札なら、表示欄に入るよう先頭の 6 文字までを使います。 -->

---

# 覚えること

型述語の判定が false なら、呼び出し側の型からその候補が外れます。

`number | string` を `input is number` の型ガード関数で調べると、偽の分岐に残るのは `string` です。

<!-- ノート: 型述語の判定が false なら、呼び出し側の型からその候補が外れます。 -->

---

# 数値と文字列を分けて案内を出す

```ts
function isNumericInput(input: unknown): input is number {
  return typeof input === "number";
}
function shelfLabel(shelfMark: number | string): string {
  if (isNumericInput(shelfMark)) {
    // number と分かってから、番号として使えるか調べる
    return Number.isNaN(shelfMark) ? "番号を確認" : "番号棚";
  }
  return shelfMark.slice(0, 6); // number が候補から外れた
}
console.log(shelfLabel(12)); // => 番号棚
console.log(shelfLabel("西")); // => 西
console.log(shelfLabel(NaN)); // => 番号を確認
```

<!-- ノート: 12 も NaN も number なので if の内側に進みます。西は false になり、number と string のうち残った string として slice を使えます。 -->

---

# 番号として使えるかは数値の分岐で調べる

| 呼び出し | 判定後の型 | 結果 |
| --- | --- | --- |
| `shelfLabel(12)` | `number` | 番号棚 |
| `shelfLabel("西")` | `string` | 西 |
| `shelfLabel(NaN)` | `number` | 番号を確認 |

`NaN` は `number` の値です。`Number.isNaN` で `NaN` かを調べます。

参考資料は[TypeScript Handbookの「Narrowing」](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)、[TypeScript 5.5の「Inferred Type Predicates」](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-5.html#inferred-type-predicates)、[サバイバルTypeScriptの「数値型」](https://typescriptbook.jp/reference/values-types-variables/number)です。説明とコード例は教材用に作成しています。

<!-- ノート: 数値の型ガードに NaN を除く条件まで足すと、NaN のときも false になります。その場合、TypeScript は false 側を文字列だと扱いますが、実際には NaN が来ます。型の確認と番号の確認は分けます。 -->

---

<!-- _class: summary -->
# まとめ

型述語の判定が false なら、呼び出し側の型からその候補が外れます。

<!-- ノート: 型述語の判定が false なら、呼び出し側の型からその候補が外れます。 -->
