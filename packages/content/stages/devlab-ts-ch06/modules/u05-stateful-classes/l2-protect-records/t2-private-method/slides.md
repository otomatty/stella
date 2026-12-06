---
sourceRefs: [SRC-typescriptbook-object-oriented-class-access-modifiers, SRC-mdn-js-array-find-20261205, SRC-mdn-js-throw-20261201, SRC-typescriptbook-object-oriented-class-fields, SRC-typescriptbook-object-oriented-class-field-initializers, SRC-typescriptbook-object-oriented-class-readonly-modifier-in-classes, SRC-typescriptbook-object-oriented-class-methods, SRC-typescriptlang-handbook-overriding-methods-20261206]
id: 5-2-2
title: 内部の検索処理を共用する
takeaway: "検索と見つからない場合の処理を private メソッドにまとめ、公開メソッドから呼びます。"
introduces: []
requires: [フィールド, this, private]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 5-2-2 内部の検索処理を共用する

<!-- ノート: 町の図書室の返却窓口で、控えから棚を確認します。 -->

---

# 二つの操作で同じ控えを探す

窓口には、控えを回収する操作と棚を確認する操作があります。
どちらにも、控えの番号を入力します。

<!-- ノート: 登録されていない番号を入れたときは、どちらの操作でも同じ案内を出したいところです。控えを探す処理をどこに書くか考えます。 -->

---

# 覚えること

検索と見つからない場合の処理を private メソッドにまとめ、公開メソッドから呼びます。

<!-- ノート: 控えを必ず見つけたい処理を requireSlip にまとめます。クラス内の二つの操作が、このメソッドを呼びます。 -->

---

# 検索の失敗を 1 か所で扱う

```ts
type ReturnSlip = { code: number; shelf: string; collected: boolean };
class ReturnSlipDesk {
  private readonly slips: ReturnSlip[] = [{ code: 12, shelf: "B2", collected: false }];
  private requireSlip(code: number): ReturnSlip {
    const slip = this.slips.find((entry) => entry.code === code);
    if (slip === undefined) throw new Error(`控えがありません ${code}`);
    return slip;
  }

  collectSlip(code: number): string {
    const slip = this.requireSlip(code);
    slip.collected = true;
    return slip.shelf;
  }
  checkShelf(code: number): string {
    return this.requireSlip(code).shelf;
  }
}
```

<!-- ノート: 12 なら requireSlip が控えを返し、公開メソッドは棚を読めます。99 なら requireSlip が例外を投げます。 -->

---

# どちらの操作でも同じ例外が出る

```ts
const desk = new ReturnSlipDesk();
console.log(desk.checkShelf(12)); // => B2
// desk.requireSlip(12); // 型エラー。クラスの外からは呼べません。
const operations = [() => desk.collectSlip(99), () => desk.checkShelf(99)];
for (const run of operations) {
  try {
    run();
  } catch (error) {
    if (error instanceof Error) console.log(error.message);
  }
}
// => 控えがありません 99
// => 控えがありません 99
```

参考資料は[サバイバルTypeScript「アクセス修飾子」の private 節](https://typescriptbook.jp/reference/object-oriented/class/access-modifiers#private)と[MDN「Array.prototype.find()」](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/find)です。説明とコード例は教材用に作成しています。

<!-- ノート: クラスの外では、コメントにした requireSlip を直接呼べません。公開操作に 99 を渡すと、どちらも同じ行で例外が発生します。 -->

---

<!-- _class: summary -->
# まとめ

検索と見つからない場合の処理を private メソッドにまとめ、公開メソッドから呼びます。

<!-- ノート: 検索と見つからない場合の処理を private メソッドにまとめ、公開メソッドから呼びます。 -->
