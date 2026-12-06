---
sourceRefs: [SRC-typescriptbook-object-oriented-class-access-modifiers, SRC-typescriptbook-object-oriented-class-constructor, SRC-typescriptbook-object-oriented-class-fields, SRC-mdn-js-comparison-20261119, SRC-typescriptlang-handbook-parameter-properties-20261206, SRC-typescriptbook-object-oriented-class-methods]
id: 2-1-2
title: 外から触る範囲を決める
takeaway: "private のフィールドはクラスの中で使い、public のメソッドで外に必要な結果を返します。"
introduces: [アクセス修飾子, public, private]
requires: [クラス, フィールド, コンストラクタ, this]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 2-1-2 外から触る範囲を決める

<!-- ノート: 町の図書室で、返却の連絡が必要かを受付画面に出します。 -->

---

# 受付画面に何を渡すか

延滞の日数をもとに、連絡が必要かを判定します。
受付画面では、判定結果だけを使います。

<!-- ノート: 画面に必要なのは、連絡するかどうかです。日数の計算や判定は、案内を作るクラスにまとめます。 -->

---

# 覚えること

private のフィールドはクラスの中で使い、public のメソッドで外に必要な結果を返します。

<!-- ノート: どこから使えるかを指定する語を、アクセス修飾子と呼びます。private はそのクラスの中に限り、public はクラスの外にも公開します。 -->

---

# 延滞の日数から連絡の要否を返す

```ts
class OverdueNotice {
  private overdueDays: number;

  constructor(days: number) {
    this.overdueDays = days;
  }

  public needsReminder(): boolean {
    return this.overdueDays >= 3; // 3 日以上で連絡する
  }
}

const notice = new OverdueNotice(3);
console.log(notice.needsReminder()); // => true
// console.log(notice.overdueDays); // 型エラー
```

<!-- ノート: クラスの中では this.overdueDays で 3 日を読めます。外からは needsReminder を呼べるので、受付画面は true を受け取れます。 -->

---

# 呼び出せる場所を確かめる

| 書き方 | クラスの中 | クラスの外 |
| --- | --- | --- |
| `private overdueDays` | 読める | 型エラー |
| `public needsReminder()` | 呼べる | 呼べる |

アクセス修飾子を省略したフィールドやメソッドは、`public` と同じ範囲で使えます。

説明とコード例は教材用に作成しています。参考資料は [サバイバルTypeScriptの「アクセス修飾子」](https://typescriptbook.jp/reference/object-oriented/class/access-modifiers)

<!-- ノート: 外から日数を直接読む行のコメントを外すと、型エラーになります。private で日数へのアクセスを絞ると、判定は公開したメソッドに集まります。 -->

---

<!-- _class: summary -->
# まとめ

private のフィールドはクラスの中で使い、public のメソッドで外に必要な結果を返します。

<!-- ノート: private のフィールドはクラスの中で使い、public のメソッドで外に必要な結果を返します。 -->
