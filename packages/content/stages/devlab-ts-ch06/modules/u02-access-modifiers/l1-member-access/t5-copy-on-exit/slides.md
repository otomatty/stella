---
sourceRefs: [SRC-typescriptbook-values-types-variables-array-spread-syntax-for-array, SRC-typescriptbook-object-oriented-class-access-modifiers, SRC-typescriptbook-object-oriented-class-readonly-modifier-in-classes, SRC-typescriptbook-object-oriented-class-methods, SRC-mdn-js-array-push]
id: 2-1-5
title: 配列をコピーして返す
takeaway: "内部の配列をコピーして返すと、戻り値への追加が内部の記録に影響しません。"
introduces: []
requires: [クラス, フィールド, this, private]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 2-1-5 配列をコピーして返す

<!-- ノート: 町の図書室で、点検済みの閲覧席を記録します。 -->

---

# 点検記録から表示用の一覧を作る

点検済みの座席は 12 番です。
画面用の一覧に 13 番を足しても、点検記録には 12 番だけを残します。

<!-- ノート: 画面で使う配列に座席を足す操作と、点検済みとして記録する操作を分けたい場面です。 -->

---

# 覚えること

内部の配列をコピーして返すと、戻り値への追加が内部の記録に影響しません。

<!-- ノート: return の行でスプレッド構文を使い、記録と同じ要素を持つ新しい配列を作って返します。 -->

---

# 点検済みの座席番号のコピーを返す

```ts
class DeskCheckLog {
  private readonly desks: number[] = [12];

  checkedDesks(): number[] {
    return [...this.desks]; // 記録のコピーを返す
  }
}

const log = new DeskCheckLog();
const displayedDesks = log.checkedDesks();
displayedDesks.push(13);
console.log(displayedDesks); // => [12, 13]
console.log(log.checkedDesks()); // => [12]
```

<!-- ノート: 最初に返した配列に 13 を足します。もう一度メソッドを呼ぶと、元の記録をコピーするので 12 だけが返ります。 -->

---

# 戻り値を受け取った側で何が変わるか

| 返す式 | 受け取った配列に 13 を足したあとの内部の記録 |
| --- | --- |
| `return this.desks` | `[12, 13]` |
| `return [...this.desks]` | `[12]` |

`private` は外からフィールド名で触る範囲を絞り、`readonly` はフィールドへの再代入を防ぎます。

説明とコード例は教材用に作成しています。参考資料は [サバイバルTypeScriptの「配列のスプレッド構文」](https://typescriptbook.jp/reference/values-types-variables/array/spread-syntax-for-array)、[サバイバルTypeScriptの「アクセス修飾子」](https://typescriptbook.jp/reference/object-oriented/class/access-modifiers)、[サバイバルTypeScriptの「クラスのreadonly修飾子」](https://typescriptbook.jp/reference/object-oriented/class/readonly-modifier-in-classes)

<!-- ノート: 内部の配列をそのまま返すと、呼び出した側からも同じ配列を変更できます。別の配列を返すことで、画面への追加と内部の記録を分けます。 -->

---

<!-- _class: summary -->
# まとめ

内部の配列をコピーして返すと、戻り値への追加が内部の記録に影響しません。

<!-- ノート: 内部の配列をコピーして返すと、戻り値への追加が内部の記録に影響しません。 -->
