---
sourceRefs: [SRC-typescriptbook-type-reuse-typeof-type-operator, SRC-typescriptbook-values-types-variables-object-type-annotation-of-objects, SRC-typescriptbook-values-types-variables-const-assertion, SRC-typescriptbook-type-reuse-indexed-access-types, SRC-typescriptbook-tips-generates-type-from-object-key, SRC-typescriptbook-values-types-variables-literal-types, SRC-typescriptbook-values-types-variables-union]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 定数に項目を足すと、型はどうなりますか？
<!-- kind: single; skills: devlab-ts-ch07; topic: t1-typeof-value -->

`const LOAN_RULE = { days: 14, renewals: 1, fine: 0 };` と `type LoanRule = typeof LOAN_RULE;` を書きました。このあと、`LOAN_RULE` に `limit: 3` の項目を足します。

- A. `LoanRule` にも `limit` が増える
- B. `LoanRule` は変わらず、`limit` は増えない
- C. `LoanRule` を手で書き直すまで、エラーになる

<details>
<summary>解答</summary>

**A** — `typeof LOAN_RULE` は定数が持つ型をそのまま取り出します。定数を直せば、型も一緒に変わります。手で書いた型だけが、書き写したまま古くなります。

</details>

### Q2. 受付表の `hours` だけの型を作る書き方はどれですか？
<!-- kind: single; skills: devlab-ts-ch07; topic: t2-property-type -->

`const DESK = { place: "中央", hours: { open: 9, close: 17 }, staff: 2 };` があります。`hours` の部分だけの型 `{ open: number; close: number }` を `DeskHours` として作ります。

- A. `type DeskHours = DESK["hours"];`
- B. `type DeskHours = (typeof DESK)["hours"];`
- C. `type DeskHours = typeof DESK("hours");`

<details>
<summary>解答</summary>

**B** — `typeof DESK` で受付表全体の型を作り、角かっこに項目名を文字列で書くと、その項目の型を取り出せます。A は値の `DESK` を型の位置に書いたのでエラー、C は `typeof` に呼び出しを書いたのでエラーです。

</details>

### Q3. 閲覧室の名前の型に代入できない値はどれですか？
<!-- kind: single; skills: devlab-ts-ch07; topic: t3-value-union -->

`const AREAS = { quiet: "静読室", group: "会話室", kids: "こども室" } as const;` と `type AreaName = (typeof AREAS)[keyof typeof AREAS];` を書きました。`const room: AreaName = …` に値を代入します。

- A. `"会話室"`
- B. `"こども室"`
- C. `"読書室"`

<details>
<summary>解答</summary>

**C** — `AreaName` は `"静読室" | "会話室" | "こども室"` のユニオン型です。一覧にない `"読書室"` はエラーになります。`as const` があるので、値は文字列そのものの型として集まります。

</details>
