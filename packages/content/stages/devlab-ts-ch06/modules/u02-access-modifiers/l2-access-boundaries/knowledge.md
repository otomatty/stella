---
sourceRefs: [SRC-typescriptbook-object-oriented-class-class-inheritance, SRC-typescriptbook-object-oriented-class-constructor, SRC-typescriptbook-object-oriented-class-access-modifiers, SRC-typescriptbook-statements-exception, SRC-mdn-js-class-constructor-20261206]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. `new ArchiveShelf("C7")` の棚番号は、どこで保存されますか？
<!-- kind: single; skills: devlab-ts-ch06; topic: t1-extend-class -->

`class ArchiveShelf extends CatalogShelf {}` と書きました。`CatalogShelf` のコンストラクタは引数を `this.shelfCode` に保存します。

- A. 子が宣言するコンストラクタの中
- B. 親が宣言したコンストラクタの中
- C. 棚番号を読み取る最初の行の中

<details>
<summary>解答</summary>

**B** — 子にはコンストラクタを書いていないので、作成時の引数は親のコンストラクタに渡ります。棚番号はそこで保存され、あとから読み取れます。

</details>

### Q2. 書庫の棚の `shelfCode` を直接読める場所はどこですか？
<!-- kind: single; skills: devlab-ts-ch06; topic: t2-protected-field -->

`CatalogShelf` は `protected shelfCode: string` を宣言し、`ArchiveShelf` はその子クラスです。

- A. `ArchiveShelf` のメソッドの中
- B. 画面に案内を出す関数の中
- C. 棚を作ったクラス外の行の中

<details>
<summary>解答</summary>

**A** — protected のフィールドは宣言したクラスと子クラスの中で読めます。画面の関数など、クラスの外にあるコードから棚番号を直接読むと型エラーになります。

</details>

### Q3. `new LoanRules(0)` では、どの順で処理が進みますか？
<!-- kind: single; skills: devlab-ts-ch06; topic: t3-validate-initial-value -->

`LoanRules` のコンストラクタは `days <= 0` なら `Error` を投げ、その条件のあとでフィールドに日数を入れます。

- A. 0 を保存してから例外を投げる
- B. 0 を保存してから設定を返す
- C. 0 を保存する前に例外を投げる

<details>
<summary>解答</summary>

**C** — 0 では条件が成り立ち、throw の行でコンストラクタの処理を中断します。あとにある代入には進みません。

</details>
