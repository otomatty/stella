---
sourceRefs: [SRC-typescriptbook-object-oriented-class-constructor, SRC-typescriptbook-object-oriented-class-field-initializers, SRC-typescriptbook-object-oriented-class-methods, SRC-mdn-js-comparison-20261119, SRC-typescriptbook-object-oriented-class-readonly-modifier-in-classes, SRC-typescriptlang-handbook-parameter-properties-20261206]
id: 5-2-1
title: 別のクラスに処理を任せる
takeaway: "別のクラスのインスタンスをフィールドに置くと、同じ相手に処理を繰り返し頼めます。"
introduces: []
requires: [クラス, インスタンス, フィールド, this, private]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 5-2-1 別のクラスに処理を任せる

<!-- ノート: 町の図書室の予約窓口で、番号を振った控えを発行します。 -->

---

# 控えの番号を発行のたびに進めたい

予約が入るたび、窓口は控えを発行します。
最初の控えは R-01、次は R-02 です。

<!-- ノート: 予約窓口の仕事のうち、番号を進める処理を別のクラスに任せます。控えを 2 枚出すときに、前の番号をどう引き継ぐでしょうか。 -->

---

# 覚えること

別のクラスのインスタンスをフィールドに置くと、同じ相手に処理を繰り返し頼めます。

<!-- ノート: 窓口を作るときに番号発行役も作っておきます。発行を頼むたび、フィールドにある同じ相手のメソッドを呼びます。 -->

---

# 一つの番号発行役に 2 回頼む

```ts
class NoticeStamp {
  private serial = 0;

  nextCode(): string {
    this.serial += 1; // 発行のたびに番号を進める
    return `R-${String(this.serial).padStart(2, "0")}`;
  }
}

class HoldNoticeDesk {
  private readonly stamp = new NoticeStamp();

  issue(): string {
    return this.stamp.nextCode(); // 同じ発行役に番号を頼む
  }
}

const desk = new HoldNoticeDesk();
console.log(desk.issue()); // => R-01
console.log(desk.issue()); // => R-02
```

<!-- ノート: new HoldNoticeDesk で窓口を作るときに、stamp の初期値も作られます。issue の中では、stamp の nextCode を呼び出します。 -->

---

# 呼び出しの間も番号を覚えている

| 窓口の操作 | 番号発行役の `serial` | 発行した控え |
| --- | --- | --- |
| 1 回目の `issue()` | 0 から 1 | R-01 |
| 2 回目の `issue()` | 1 から 2 | R-02 |

参考資料は[サバイバルTypeScript「フィールドの初期化子」](https://typescriptbook.jp/reference/object-oriented/class/field-initializers)と[「メソッド」](https://typescriptbook.jp/reference/object-oriented/class/methods)です。説明とコード例は教材用に作成しています。

<!-- ノート: フィールドに置いた発行役が 1 回目の番号を覚えています。issue のたびに発行役を新しく作ると、毎回 0 から数え始めます。 -->

---

<!-- _class: summary -->
# まとめ

別のクラスのインスタンスをフィールドに置くと、同じ相手に処理を繰り返し頼めます。

<!-- ノート: 別のクラスのインスタンスをフィールドに置くと、同じ相手に処理を繰り返し頼めます。 -->
