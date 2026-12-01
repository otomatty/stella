---
sourceRefs: [SRC-typescriptbook-values-types-variables-literal-types, SRC-typescriptbook-values-types-variables-union, SRC-typescriptbook-statements-control-flow-analysis-and-type-guard]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. `Shelf = "絵本" | "図鑑" | "小説"` を引数の型にすると、どの呼び出しが通りますか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t1-literal-union -->

- A. `shelfSign("図鑑")`
- B. `shelfSign("雑誌")`
- C. `shelfSign(3)`

<details>
<summary>解答</summary>

**A** — 図鑑は Shelf の候補です。雑誌と数値は候補に含まれません。

</details>

### Q2. 戻り値が Shelf の関数について、正しい説明はどれですか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t2-return-literal -->

- A. 型に挙げた候補すべてを1回で返す
- B. どの分岐でも候補のどれかを返す
- C. string なら候補にない値も返せる

<details>
<summary>解答</summary>

**B** — 戻り値の型は、各経路で返せる値を制限します。候補すべてを使う義務はありません。

</details>

### Q3. 入力を Shelf に絞る関数が、候補にない入力に undefined を返す場合、適切な戻り値の型はどれですか？
<!-- kind: single; skills: devlab-ts-ch03; topic: t3-parse-literal -->

- A. Shelf
- B. string
- C. `Shelf | undefined`

<details>
<summary>解答</summary>

**C** — 候補に合う値と、合わなかった場合の両方を戻り値の型に書きます。

</details>

