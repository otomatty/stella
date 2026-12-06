---
sourceRefs: [SRC-typescriptbook-object-oriented-class-constructor, SRC-typescriptbook-statements-exception, SRC-typescriptbook-object-oriented-class-readonly-modifier-in-classes, SRC-mdn-js-comparison-20261119, SRC-mdn-js-throw-20261201]
id: 2-2-3
title: 作る前に初期値を確かめる
takeaway: "コンストラクタで初期値を確かめ、条件から外れる値はフィールドに保存する前に例外にします。"
introduces: []
requires: [クラス, フィールド, コンストラクタ, this, インスタンス]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 2-2-3 作る前に初期値を確かめる

<!-- ノート: 町の図書室で、本の貸出日数を設定します。 -->

---

# 貸出日数は 0 より大きくする

通常の本は 14 日間借りられます。
設定に 0 日が入力されたら、その設定での貸し出しは始められません。

<!-- ノート: 貸出を受け付ける時点で気づくと、設定の入力まで戻って直すことになります。設定を作る時点で日数を確認しましょう。 -->

---

# 覚えること

コンストラクタで初期値を確かめ、条件から外れる値はフィールドに保存する前に例外にします。

<!-- ノート: コンストラクタの先頭で日数を調べます。0 以下なら throw で処理を中断します。条件を満たす値は、そのあとの代入まで進みます。 -->

---

# 日数を調べてから保存する

```ts
class LoanRules {
  readonly loanDays: number;

  constructor(days: number) {
    if (days <= 0) {
      throw new Error("貸出日数は 0 より大きくしてください");
    }
    this.loanDays = days; // 条件を満たした値を保存する
  }
}

console.log(new LoanRules(14).loanDays); // => 14

try {
  new LoanRules(0);
} catch (error) {
  if (error instanceof Error) {
    console.log(error.message); // => "貸出日数は 0 より大きくしてください"
  }
}
```

<!-- ノート: 14 を渡すと代入まで進みます。0 を渡すと代入の手前で例外が起きます。確認用の try と catch で例外のメッセージを表示します。 -->

---

# 保存の行まで進むかを確かめる

| 呼び出し | コンストラクタで起こること | 結果 |
| --- | --- | --- |
| `new LoanRules(14)` | 代入まで進む | 貸出日数は 14 |
| `new LoanRules(0)` | 代入前に例外を投げる | 呼び出し元にインスタンスは返らない |

説明とコード例は教材用に作成しています。参考資料は [サバイバルTypeScriptの「コンストラクタ」](https://typescriptbook.jp/reference/object-oriented/class/constructor)、[サバイバルTypeScriptの「例外処理」](https://typescriptbook.jp/reference/statements/exception)、[サバイバルTypeScriptの「クラスのreadonly修飾子」](https://typescriptbook.jp/reference/object-oriented/class/readonly-modifier-in-classes)

<!-- ノート: 0 も number 型なので、条件は作成時に実際の値を使って調べます。設定を作れた場合は、検証済みの日数が入っています。 -->

---

<!-- _class: summary -->
# まとめ

コンストラクタで初期値を確かめ、条件から外れる値はフィールドに保存する前に例外にします。

<!-- ノート: コンストラクタで初期値を確かめ、条件から外れる値はフィールドに保存する前に例外にします。 -->
