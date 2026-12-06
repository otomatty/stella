---
sourceRefs: [SRC-typescriptlang-tsconfig-noimplicitoverride-20261206, SRC-typescriptbook-object-oriented-class-class-inheritance, SRC-mdn-js-class-constructor-20261206, SRC-typescriptlang-handbook-overriding-methods-20261206]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 子クラスで上限を 30 分にする宣言はどれですか？
<!-- kind: single; skills: devlab-ts-ch06; topic: t1-override -->

親の `BoothUse` に、60 を返す `maxMinutes(): number` があります。`QuietBooth` で同じメソッドを上書きします。課題では `noImplicitOverride` が有効です。

- A. `public maxMinutes(): number { return 30; }`
- B. `override maxMinutes(): number { return 30; }`
- C. `protected maxMinutes(): number { return 30; }`

<details>
<summary>解答</summary>

**B** — `override` を付けると、親の `maxMinutes` を上書きすることを宣言できます。`public` と `protected` はアクセス範囲を指定するための修飾子です。

</details>

### Q2. 部屋番号と定員を設定するには、どの順で書きますか？
<!-- kind: single; skills: devlab-ts-ch06; topic: t2-super-constructor -->

`GroupBooth` のコンストラクタで、親に部屋番号 `"R2"` を渡し、`this.maxReaders` に 4 を入れます。

- A. `this.maxReaders = 4`、次に `super("R2")`
- B. `super()`、次に `this.maxReaders = 4`
- C. `super("R2")`、次に `this.maxReaders = 4`

<details>
<summary>解答</summary>

**C** — 親のコンストラクタは部屋番号を受け取ります。`super("R2")` でその初期化を済ませると、子のコンストラクタで `this` を使って定員を設定できます。

</details>

### Q3. 静かなブースに問い合わせると、どの案内が返りますか？
<!-- kind: single; skills: devlab-ts-ch06; topic: t3-inherited-call -->

`new QuietBooth().notice()` を呼びます。`BoothUse` の `notice()` は `this.maxMinutes()` の結果に「 分まで」を付けます。`maxMinutes()` は親では 60、`QuietBooth` では 30 を返します。

- A. `"30 分まで"` が返る
- B. `"60 分まで"` が返る
- C. `" 分まで"` が返る

<details>
<summary>解答</summary>

**A** — `new QuietBooth().notice()` の中では `this` が `QuietBooth` の値を指します。その値の `maxMinutes()` は 30 を返すので、親から引き継いだ案内文にも 30 が入ります。

</details>
