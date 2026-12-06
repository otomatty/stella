---
sourceRefs: [SRC-typescriptbook-object-oriented-class-class-inheritance, SRC-typescriptlang-handbook-overriding-methods-20261206, SRC-typescriptbook-object-oriented-class-methods, SRC-typescriptlang-tsconfig-noimplicitoverride-20261206]
id: 4-1-3
title: 親の処理から子の動きを呼ぶ
takeaway: "子の値で親から引き継いだ処理を呼ぶと、その中の this は子の値を指します。"
introduces: []
requires: [親クラス, 子クラス, extends, this, override]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 4-1-3 親の処理から子の動きを呼ぶ

<!-- ノート: 町の図書室の受付で、ブースの利用時間を案内するメッセージを作ります。 -->

---

# 案内文の書式をそろえる

通常のブースは 60 分、静かなブースは 30 分までです。表示はどちらも「○ 分まで」の形にします。

<!-- ノート: 上限の分数はブースごとに決まっています。受付が使う案内文の組み立ては、一か所に書きます。 -->

---

# 覚えること

子の値で親から引き継いだ処理を呼ぶと、その中の `this` は子の値を指します。

<!-- ノート: メソッドを書いた場所が親クラスでも、this はそのメソッドを呼んだときの値です。 -->

---

# 親の案内文で上限を問い合わせる

```ts
class BoothUse {
  maxMinutes(): number {
    return 60;
  }

  notice(): string {
    return `${this.maxMinutes()} 分まで`;
  }
}
```

```ts
class QuietBooth extends BoothUse {
  override maxMinutes(): number {
    return 30;
  }
}
```

<!-- ノート: notice は this の maxMinutes を呼びます。その結果を文字列に入れて返します。 -->

---

# 呼び出した値によって分数が変わる

```ts
console.log(new BoothUse().notice()); // => 60 分まで
console.log(new QuietBooth().notice()); // => 30 分まで
```

説明とコード例は教材用に作成しています。[TypeScript Handbook「Overriding Methods」](https://www.typescriptlang.org/docs/handbook/2/classes.html#overriding-methods)

<!-- ノート: QuietBooth は notice を親から引き継ぎます。その中の this は QuietBooth の値なので、maxMinutes を呼ぶと上書きした処理が 30 を返します。 -->

---

<!-- _class: summary -->
# まとめ

子の値で親から引き継いだ処理を呼ぶと、その中の `this` は子の値を指します。

<!-- ノート: 子の値で親から引き継いだ処理を呼ぶと、その中の this は子の値を指します。 -->
