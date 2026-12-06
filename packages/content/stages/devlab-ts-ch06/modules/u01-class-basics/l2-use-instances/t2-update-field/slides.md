---
sourceRefs: [SRC-typescriptbook-object-oriented-class-fields, SRC-typescriptbook-object-oriented-class-methods, SRC-typescriptbook-object-oriented-class-field-initializers, SRC-typescriptlang-handbook-overriding-methods-20261206, SRC-mdn-js-comparison-20261119, SRC-mdn-js-return-20261119]
id: 1-2-2
title: 更新した値を次に使う
takeaway: "メソッドでフィールドを更新すると、同じインスタンスの次の呼び出しでその値を使えます。"
introduces: []
requires: [クラス, インスタンス, フィールド, this]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 1-2-2 更新した値を次に使う

<!-- ノート: 町の図書室の閲覧席は、一回につき 60 分使えます。 -->

---

# 使った時間を二回記録する

同じ利用者が、先に 15 分、続いて 10 分使いました。
受付では、今回の記録を足したあとで残り時間を案内します。

<!-- ノート: 利用済みの分数は記録するたびに増えます。二回目の記録では、先の 15 分を含めて考えます。 -->

---

# 覚えること

メソッドでフィールドを更新すると、同じインスタンスの次の呼び出しでその値を使えます。

<!-- ノート: 閲覧の記録は使った分数をゼロから始めます。使った分を受け取るたびに、それまでの分数に上乗せします。 -->

---

# 使った分を足し、残りを計算する

```ts
class ReadingSession {
  usedMinutes = 0;
  useMinutes(minutes: number): void {
    this.usedMinutes += minutes;
  }
  minutesLeft(): number {
    return 60 - this.usedMinutes;
  }
}
```

<!-- ノート: useMinutes は、今の usedMinutes に受け取った分数を足して、同じフィールドに戻します。minutesLeft は、その時点の合計を 60 から引きます。 -->

---

# 同じ記録に続けて足す

前のスライドのコードに続けて実行します。

```ts
const session = new ReadingSession();
session.useMinutes(15);
console.log(session.usedMinutes); // => 15
session.useMinutes(10);
console.log(session.minutesLeft()); // => 35
```

<!-- ノート: 最初の呼び出しで 15 が残ります。次の呼び出しで 10 を足すと 25 になり、残りは 60 から 25 を引いた 35 分です。 -->

---

<!-- _class: summary -->
# まとめ

メソッドでフィールドを更新すると、同じインスタンスの次の呼び出しでその値を使えます。

<!-- ノート: メソッドでフィールドを更新すると、同じインスタンスの次の呼び出しでその値を使えます。 -->
