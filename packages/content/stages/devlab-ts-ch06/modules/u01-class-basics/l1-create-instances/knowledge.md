---
sourceRefs: [SRC-typescriptbook-object-oriented-class-constructor, SRC-mdn-js-comparison-20261119, SRC-typescriptbook-object-oriented-class-fields, SRC-typescriptbook-object-oriented-class-field-initializers, SRC-typescriptbook-object-oriented-class-methods]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 同じクラスから作った二つの値を比べると、何が返りますか？
<!-- kind: single; skills: devlab-ts-ch06; topic: t1-class-new -->

`class ReturnDesk {}` を宣言し、`new ReturnDesk() === new ReturnDesk()` を評価します。

- A. 同じクラスを使うため `true` が返る
- B. 別のインスタンスを作るため `false` が返る
- C. フィールドが空なので `undefined` が返る

<details>
<summary>解答</summary>

**B** — `new` を呼ぶたびに別のインスタンスができます。`===` は同じ一つのオブジェクトを比べた場合に `true` を返します。

</details>

### Q2. 作った目印から棚番号を取り出す式はどれですか？
<!-- kind: single; skills: devlab-ts-ch06; topic: t2-typed-field -->

`ShelfMarker` に `shelfCode: string = "A3"` と書き、`const marker = new ShelfMarker();` で目印を一つ作ります。

- A. `marker.string`
- B. `marker.shelfCode()`
- C. `marker.shelfCode`

<details>
<summary>解答</summary>

**C** — インスタンスにドットとフィールド名を続けると、初期値の `"A3"` を読めます。`string` は型で、フィールドを読むときにかっこは付けません。

</details>

### Q3. 受け取った棚番号を、作成中の目印に入れる行はどれですか？
<!-- kind: single; skills: devlab-ts-ch06; topic: t3-constructor -->

`ShelfMarker` に `shelfCode: string;` を宣言しました。`constructor(code: string)` の中に、`new ShelfMarker("B2")` で渡す棚番号を保存する行を書きます。

- A. `this.shelfCode = code;`
- B. `code = this.shelfCode;`
- C. `this.shelfCode = "code";`

<details>
<summary>解答</summary>

**A** — 左辺の `this.shelfCode` が作成中の目印の項目です。右辺に引数の `code` を書くと、渡された `"B2"` が入ります。

</details>

### Q4. B2 の目印のメソッドを呼ぶと、どの案内が返りますか？
<!-- kind: single; skills: devlab-ts-ch06; topic: t4-class-method -->

`ShelfMarker` の `notice()` は `this.shelfCode` の前に「棚 」を付けて返します。A3 の目印を作ったあとで、`new ShelfMarker("B2").notice()` を呼びます。

- A. 最初に作った目印の「棚 A3」
- B. 呼び出した目印の「棚 B2」
- C. 番号が付かずに「棚 」だけ

<details>
<summary>解答</summary>

**B** — この呼び出しで `this` が指すのは、B2 の目印です。その目印から `"B2"` を読んで案内を作ります。

</details>
