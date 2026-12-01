---
sourceRefs: [SRC-typescriptbook-values-types-variables-type-inference]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 次の変数の型として正しいものを選んでください。
<!-- kind: single; skills: devlab-ts-ch01; topic: t7-let-inference -->

```ts
// 店名を入れ直せる変数として作る
let shopName = "南店";
```

- A. `"南店"`
- B. `string`
- C. `number`

<details>
<summary>解答</summary>

**B** — let なので、別の文字列にも入れ直せる string と推論されます。

</details>

### Q2. 次の関数の戻り値の型はどれですか？
<!-- kind: single; skills: devlab-ts-ch01; topic: t3-union-return -->

```ts
// 重さを受け取り、配送の区分を返す関数を作る
function deliveryClass(weight: number) {
  // もし2より小さいなら
  if (weight < 2) {
    // 軽量という文字を返す
    return "軽量";
  }
  // 通常という文字を返す
  return "通常";
}
```

- A. `number`
- B. `"軽量" | "通常"`
- C. `boolean`

<details>
<summary>解答</summary>

**B** — 二つの return で返す文字列を、縦棒でつないだ型に推論されます。

</details>

### Q3. `"B-204"[0]` は `"B"`、`""[0]` は `undefined` です。
<!-- kind: boolean; skills: devlab-ts-ch01; topic: t6-index-undefined -->

- A. 正しい
- B. 誤り

<details>
<summary>解答</summary>

**A** — 番号は 0 からです。空の文字列には 0 番目の文字がありません。この課題の設定では、添字で取り出す値の型は `string | undefined` です。

</details>

### Q4. 次の説明で正しいものをすべて選んでください。
<!-- kind: multiple; skills: devlab-ts-ch01; topic: t1-const-inference, t8-to-fixed -->

- A. `export const LIMIT = 12` の LIMIT の型は `12`
- B. `export const IS_OPEN = false` の値は文字列である
- C. `(25).toFixed(1)` は `"25.0"`
- D. 条件演算子では、条件に合わないときにコロンの後ろの値が選ばれる

<details>
<summary>解答</summary>

**A, C, D** — const は値そのものの型です。false は引用符がない真偽値です。toFixed の結果は文字列です。条件に合わないときはコロンの後ろの値です。

</details>

### Q5. 次の呼び出しの結果はどれですか？
<!-- kind: single; skills: devlab-ts-ch01; topic: t3-union-return -->

```ts
// 重さから配送のサイズを決める関数を作る
function parcelSize(weight: number) {
  // サイズを入れ直せる変数として作る
  let size = "大";
  // もし2より小さいなら
  if (weight < 2) {
    // 小に入れ直す
    size = "小";
  } else if (weight < 5) {
    // 中に入れ直す
    size = "中";
  }
  // サイズを返す
  return size;
}
// 重さ1で呼び出す
parcelSize(1);
```

- A. `"小"`
- B. `"中"`
- C. `"大"`

<details>
<summary>解答</summary>

**A** — 最初の条件に合うので小です。続く else if の条件は確かめません。

</details>

### Q6. 型推論の説明として正しいものはどれですか？
<!-- kind: single; skills: devlab-ts-ch01; topic: t1-const-inference -->

- A. 値の種類をコロンの後ろに書くことです。
- B. 型を書き添えずに、値から型を決めることです。
- C. 作った変数にあとから値を入れ直すことです。

<details>
<summary>解答</summary>

**B** — 型を書き添えずに、値から型を決めることを型推論と呼びます。A は型注釈、C は再代入の説明です。

</details>

### Q7. リテラル型とユニオン型の説明として正しいものをすべて選んでください。
<!-- kind: multiple; skills: devlab-ts-ch01; topic: t3-union-return, t1-const-inference -->

- A. リテラル型は、値ひとつを表す型です。
- B. リテラル型は、数値全般を表す型です。
- C. ユニオン型は、型を `|` でつないで「どれかひとつ」を表す型です。
- D. ユニオン型は、true と false の二つだけをとる型です。

<details>
<summary>解答</summary>

**A, C** — リテラル型は「値ひとつを表す型」で、ユニオン型は型を `|` でつないだ「どれかひとつ」を表す型です。B は number、D は boolean の説明です。

</details>

### Q8. `条件 ? A : B` という形を何と呼びますか？
<!-- kind: single; skills: devlab-ts-ch01; topic: t4-conditional -->

- A. 型注釈
- B. ユニオン型
- C. 条件演算子

<details>
<summary>解答</summary>

**C** — `条件 ? A : B` という形を条件演算子と呼び、条件に合えば A、合わなければ B になります。型注釈は値の種類を書く書き方で、ユニオン型は型を `|` でつなぎます。

</details>
