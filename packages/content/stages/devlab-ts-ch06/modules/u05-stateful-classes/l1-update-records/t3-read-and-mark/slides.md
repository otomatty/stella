---
sourceRefs: [SRC-mdn-js-array-find-20261205, SRC-typescriptbook-object-oriented-class-fields, SRC-typescriptbook-object-oriented-class-field-initializers, SRC-mdn-js-comparison-20261119]
id: 5-1-3
title: 読み出した記録に印を残す
takeaway: "見つけた記録のプロパティを変えると、配列に入っている記録にも変更が残ります。"
introduces: []
requires: [フィールド, this, private]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 5-1-3 読み出した記録に印を残す

<!-- ノート: 町の図書室で、返却された本の控えを受け取ります。 -->

---

# 受け取った控えに印を付けたい

控え番号 12 には、返却先の棚 B2 が記録されています。
窓口で番号を照合したら、棚を案内して受け取り済みの印を残します。

<!-- ノート: 棚を案内したあとも、窓口で受け取ったかどうかを確認したいところです。検索で取り出した控えを使って印を付けます。 -->

---

# 覚えること

見つけた記録のプロパティを変えると、配列に入っている記録にも変更が残ります。

<!-- ノート: find が見つけるのは、配列に入っているオブジェクトそのものです。まず undefined かを調べ、その後で印となる値を変えます。 -->

---

# 控え番号 12 に受け取り済みの印を付ける

```ts
type ReturnSlip = { code: number; shelf: string; collected: boolean };

class ReturnSlipDesk {
  private readonly slips: ReturnSlip[] = [
    { code: 12, shelf: "B2", collected: false },
  ];

  collectSlip(code: number): string | undefined {
    const slip = this.slips.find((entry) => entry.code === code);
    if (slip === undefined) return undefined;
    slip.collected = true; // 見つけた控えに印を付ける
    return slip.shelf;
  }

  isCollected(code: number): boolean {
    return this.slips.find((entry) => entry.code === code)?.collected ?? false;
  }
}
```

<!-- ノート: 12 で検索したときは、slip と配列の要素が同じ控えを指しています。99 で検索すると対象の控えが無いので、印を付ける行に進みません。 -->

---

# 付けた印を読み直す

```ts
const desk = new ReturnSlipDesk();
console.log(desk.isCollected(12)); // => false
console.log(desk.collectSlip(12)); // => B2
console.log(desk.isCollected(12)); // => true
console.log(desk.collectSlip(99)); // => undefined
```

参考資料は[MDN「Array.prototype.find()」](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/find)と[サバイバルTypeScript「フィールド」](https://typescriptbook.jp/reference/object-oriented/class/fields)です。説明とコード例は教材用に作成しています。

<!-- ノート: 12 の控えは最初は未回収です。collectSlip で印を付けて棚 B2 を返し、その後 isCollected で読み直すと true です。 -->

---

<!-- _class: summary -->
# まとめ

見つけた記録のプロパティを変えると、配列に入っている記録にも変更が残ります。

<!-- ノート: 見つけた記録のプロパティを変えると、配列に入っている記録にも変更が残ります。 -->
